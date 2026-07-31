(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[34452],{16365:function(e,t,n){"use strict";n.d(t,{Z:function(){return o}});var i=n(75271),r=n(1806);function o(e){let t=(0,i.useRef)(null),n=(0,i.useRef)(null);return n.current&&n.current.update(e),(0,i.useEffect)(()=>(n.current=new r.cW({...e,ref:t}),()=>{n.current=null}),[]),i.createElement("div",{ref:t})}},99279:function(e,t,n){"use strict";n.d(t,{t8:function(){return p},jD:function(){return u},QZ:function(){return m},IY:function(){return d},Ly:function(){return g},pB:function(){return v},oW:function(){return f},oC:function(){return iz},Ql:function(){return iE},FD:function(){return iA},X6:function(){return iD},Cz:function(){return iW},Z_:function(){return n4},yF:function(){return ip},OL:function(){return nD},U:function(){return ng},q7:function(){return nh},F1:function(){return nC},n3:function(){return ia},Z:function(){return t2},wQ:function(){return t5},Qj:function(){return t8},ZB:function(){return nL},Eg:function(){return nc},lM:function(){return nY},OQ:function(){return nG},oI:function(){return nk},Zp:function(){return t9},t_:function(){return nV},JU:function(){return it},WD:function(){return nu},xx:function(){return n0},wv:function(){return nJ},OH:function(){return ir},S2:function(){return nF},vG:function(){return ni},W0:function(){return ns},dW:function(){return is},Rf:function(){return n$},RX:function(){return no},f5:function(){return na},lp:function(){return nz},OW:function(){return n9},Hm:function(){return n5},$i:function(){return nj},so:function(){return iv},k5:function(){return t4},Ky:function(){return t7},J3:function(){return ne},RY:function(){return n1},s$:function(){return nW},Q5:function(){return nP},N5:function(){return nq},Vt:function(){return nt},kE:function(){return nS},J$:function(){return nM},AL:function(){return nR},nb:function(){return nN},PS:function(){return nx},hO:function(){return iy},m:function(){return nE},oj:function(){return nA},_2:function(){return nT},VV:function(){return iu},be:function(){return iw},B1:function(){return ib},nu:function(){return nH}});var i,r,o,s,a,l,c,h,u,d,f,p,m,g,v,b={value:()=>{}};function y(){for(var e,t=0,n=arguments.length,i={};t<n;++t){if(!(e=arguments[t]+"")||e in i||/[\s.]/.test(e))throw Error("illegal type: "+e);i[e]=[]}return new x(i)}function x(e){this._=e}function w(e,t,n){for(var i=0,r=e.length;i<r;++i)if(e[i].name===t){e[i]=b,e=e.slice(0,i).concat(e.slice(i+1));break}return null!=n&&e.push({name:t,value:n}),e}function k(){}function _(e){return null==e?k:function(){return this.querySelector(e)}}function z(){return[]}function M(e){return null==e?z:function(){return this.querySelectorAll(e)}}function S(e){return function(){return this.matches(e)}}function C(e){return function(t){return t.matches(e)}}x.prototype=y.prototype={constructor:x,on:function(e,t){var n,i=this._,r=(e+"").trim().split(/^|\s+/).map(function(e){var t="",n=e.indexOf(".");if(n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),e&&!i.hasOwnProperty(e))throw Error("unknown type: "+e);return{type:e,name:t}}),o=-1,s=r.length;if(arguments.length<2){for(;++o<s;)if((n=(e=r[o]).type)&&(n=function(e,t){for(var n,i=0,r=e.length;i<r;++i)if((n=e[i]).name===t)return n.value}(i[n],e.name)))return n;return}if(null!=t&&"function"!=typeof t)throw Error("invalid callback: "+t);for(;++o<s;)if(n=(e=r[o]).type)i[n]=w(i[n],e.name,t);else if(null==t)for(n in i)i[n]=w(i[n],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new x(e)},call:function(e,t){if((n=arguments.length-2)>0)for(var n,i,r=Array(n),o=0;o<n;++o)r[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw Error("unknown type: "+e);for(i=this._[e],o=0,n=i.length;o<n;++o)i[o].value.apply(t,r)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error("unknown type: "+e);for(var i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(t,n)}};var T=Array.prototype.find;function E(){return this.firstElementChild}var A=Array.prototype.filter;function O(){return Array.from(this.children)}function j(e){return Array(e.length)}function P(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}function I(e,t,n,i,r,o){for(var s,a=0,l=t.length,c=o.length;a<c;++a)(s=t[a])?(s.__data__=o[a],i[a]=s):n[a]=new P(e,o[a]);for(;a<l;++a)(s=t[a])&&(r[a]=s)}function $(e,t,n,i,r,o,s){var a,l,c,h=new Map,u=t.length,d=o.length,f=Array(u);for(a=0;a<u;++a)(l=t[a])&&(f[a]=c=s.call(l,l.__data__,a,t)+"",h.has(c)?r[a]=l:h.set(c,l));for(a=0;a<d;++a)c=s.call(e,o[a],a,o)+"",(l=h.get(c))?(i[a]=l,l.__data__=o[a],h.delete(c)):n[a]=new P(e,o[a]);for(a=0;a<u;++a)(l=t[a])&&h.get(f[a])===l&&(r[a]=l)}function N(e){return e.__data__}function L(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}P.prototype={constructor:P,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};var D="http://www.w3.org/1999/xhtml",H={svg:"http://www.w3.org/2000/svg",xhtml:D,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function R(e){var t=e+="",n=t.indexOf(":");return n>=0&&"xmlns"!==(t=e.slice(0,n))&&(e=e.slice(n+1)),H.hasOwnProperty(t)?{space:H[t],local:e}:e}function B(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function V(e,t){return e.style.getPropertyValue(t)||B(e).getComputedStyle(e,null).getPropertyValue(t)}function F(e){return e.trim().split(/^|\s+/)}function U(e){return e.classList||new W(e)}function W(e){this._node=e,this._names=F(e.getAttribute("class")||"")}function q(e,t){for(var n=U(e),i=-1,r=t.length;++i<r;)n.add(t[i])}function J(e,t){for(var n=U(e),i=-1,r=t.length;++i<r;)n.remove(t[i])}function Z(){this.textContent=""}function Y(){this.innerHTML=""}function Q(){this.nextSibling&&this.parentNode.appendChild(this)}function X(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function G(e){var t=R(e);return(t.local?function(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}:function(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===D&&t.documentElement.namespaceURI===D?t.createElement(e):t.createElementNS(n,e)}})(t)}function K(){return null}function ee(){var e=this.parentNode;e&&e.removeChild(this)}function et(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function en(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function ei(e){return function(){var t=this.__on;if(t){for(var n,i=0,r=-1,o=t.length;i<o;++i)(n=t[i],e.type&&n.type!==e.type||n.name!==e.name)?t[++r]=n:this.removeEventListener(n.type,n.listener,n.options);++r?t.length=r:delete this.__on}}}function er(e,t,n){return function(){var i,r=this.__on,o=function(e){t.call(this,e,this.__data__)};if(r){for(var s=0,a=r.length;s<a;++s)if((i=r[s]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=o,i.options=n),i.value=t;return}}this.addEventListener(e.type,o,n),i={type:e.type,name:e.name,value:t,listener:o,options:n},r?r.push(i):this.__on=[i]}}function eo(e,t,n){var i=B(e),r=i.CustomEvent;"function"==typeof r?r=new r(t,n):(r=i.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}W.prototype={add:function(e){0>this._names.indexOf(e)&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};var es=[null];function ea(e,t){this._groups=e,this._parents=t}function el(){return new ea([[document.documentElement]],es)}function ec(e){return"string"==typeof e?new ea([[document.querySelector(e)]],[document.documentElement]):new ea([[e]],es)}function eh(e,t){if(e=function(e){let t;for(;t=e.sourceEvent;)e=t;return e}(e),void 0===t&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var i=n.createSVGPoint();return i.x=e.clientX,i.y=e.clientY,[(i=i.matrixTransform(t.getScreenCTM().inverse())).x,i.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}ea.prototype=el.prototype={constructor:ea,select:function(e){"function"!=typeof e&&(e=_(e));for(var t=this._groups,n=t.length,i=Array(n),r=0;r<n;++r)for(var o,s,a=t[r],l=a.length,c=i[r]=Array(l),h=0;h<l;++h)(o=a[h])&&(s=e.call(o,o.__data__,h,a))&&("__data__"in o&&(s.__data__=o.__data__),c[h]=s);return new ea(i,this._parents)},selectAll:function(e){if("function"==typeof e){var t;t=e,e=function(){var e;return e=t.apply(this,arguments),null==e?[]:Array.isArray(e)?e:Array.from(e)}}else e=M(e);for(var n=this._groups,i=n.length,r=[],o=[],s=0;s<i;++s)for(var a,l=n[s],c=l.length,h=0;h<c;++h)(a=l[h])&&(r.push(e.call(a,a.__data__,h,l)),o.push(a));return new ea(r,o)},selectChild:function(e){var t;return this.select(null==e?E:(t="function"==typeof e?e:C(e),function(){return T.call(this.children,t)}))},selectChildren:function(e){var t;return this.selectAll(null==e?O:(t="function"==typeof e?e:C(e),function(){return A.call(this.children,t)}))},filter:function(e){"function"!=typeof e&&(e=S(e));for(var t=this._groups,n=t.length,i=Array(n),r=0;r<n;++r)for(var o,s=t[r],a=s.length,l=i[r]=[],c=0;c<a;++c)(o=s[c])&&e.call(o,o.__data__,c,s)&&l.push(o);return new ea(i,this._parents)},data:function(e,t){if(!arguments.length)return Array.from(this,N);var n=t?$:I,i=this._parents,r=this._groups;"function"!=typeof e&&(b=e,e=function(){return b});for(var o=r.length,s=Array(o),a=Array(o),l=Array(o),c=0;c<o;++c){var h=i[c],u=r[c],d=u.length,f="object"==typeof(v=e.call(h,h&&h.__data__,c,i))&&"length"in v?v:Array.from(v),p=f.length,m=a[c]=Array(p),g=s[c]=Array(p);n(h,u,m,g,l[c]=Array(d),f,t);for(var v,b,y,x,w=0,k=0;w<p;++w)if(y=m[w]){for(w>=k&&(k=w+1);!(x=g[k])&&++k<p;);y._next=x||null}}return(s=new ea(s,i))._enter=a,s._exit=l,s},enter:function(){return new ea(this._enter||this._groups.map(j),this._parents)},exit:function(){return new ea(this._exit||this._groups.map(j),this._parents)},join:function(e,t,n){var i=this.enter(),r=this,o=this.exit();return"function"==typeof e?(i=e(i))&&(i=i.selection()):i=i.append(e+""),null!=t&&(r=t(r))&&(r=r.selection()),null==n?o.remove():n(o),i&&r?i.merge(r).order():r},merge:function(e){for(var t=e.selection?e.selection():e,n=this._groups,i=t._groups,r=n.length,o=i.length,s=Math.min(r,o),a=Array(r),l=0;l<s;++l)for(var c,h=n[l],u=i[l],d=h.length,f=a[l]=Array(d),p=0;p<d;++p)(c=h[p]||u[p])&&(f[p]=c);for(;l<r;++l)a[l]=n[l];return new ea(a,this._parents)},selection:function(){return this},order:function(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var i,r=e[t],o=r.length-1,s=r[o];--o>=0;)(i=r[o])&&(s&&4^i.compareDocumentPosition(s)&&s.parentNode.insertBefore(i,s),s=i);return this},sort:function(e){function t(t,n){return t&&n?e(t.__data__,n.__data__):!t-!n}e||(e=L);for(var n=this._groups,i=n.length,r=Array(i),o=0;o<i;++o){for(var s,a=n[o],l=a.length,c=r[o]=Array(l),h=0;h<l;++h)(s=a[h])&&(c[h]=s);c.sort(t)}return new ea(r,this._parents).order()},call:function(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this},nodes:function(){return Array.from(this)},node:function(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var i=e[t],r=0,o=i.length;r<o;++r){var s=i[r];if(s)return s}return null},size:function(){let e=0;for(let t of this)++e;return e},empty:function(){return!this.node()},each:function(e){for(var t=this._groups,n=0,i=t.length;n<i;++n)for(var r,o=t[n],s=0,a=o.length;s<a;++s)(r=o[s])&&e.call(r,r.__data__,s,o);return this},attr:function(e,t){var n=R(e);if(arguments.length<2){var i=this.node();return n.local?i.getAttributeNS(n.space,n.local):i.getAttribute(n)}return this.each((null==t?n.local?function(e){return function(){this.removeAttributeNS(e.space,e.local)}}:function(e){return function(){this.removeAttribute(e)}}:"function"==typeof t?n.local?function(e,t){return function(){var n=t.apply(this,arguments);null==n?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}:function(e,t){return function(){var n=t.apply(this,arguments);null==n?this.removeAttribute(e):this.setAttribute(e,n)}}:n.local?function(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}:function(e,t){return function(){this.setAttribute(e,t)}})(n,t))},style:function(e,t,n){return arguments.length>1?this.each((null==t?function(e){return function(){this.style.removeProperty(e)}}:"function"==typeof t?function(e,t,n){return function(){var i=t.apply(this,arguments);null==i?this.style.removeProperty(e):this.style.setProperty(e,i,n)}}:function(e,t,n){return function(){this.style.setProperty(e,t,n)}})(e,t,null==n?"":n)):V(this.node(),e)},property:function(e,t){return arguments.length>1?this.each((null==t?function(e){return function(){delete this[e]}}:"function"==typeof t?function(e,t){return function(){var n=t.apply(this,arguments);null==n?delete this[e]:this[e]=n}}:function(e,t){return function(){this[e]=t}})(e,t)):this.node()[e]},classed:function(e,t){var n=F(e+"");if(arguments.length<2){for(var i=U(this.node()),r=-1,o=n.length;++r<o;)if(!i.contains(n[r]))return!1;return!0}return this.each(("function"==typeof t?function(e,t){return function(){(t.apply(this,arguments)?q:J)(this,e)}}:t?function(e){return function(){q(this,e)}}:function(e){return function(){J(this,e)}})(n,t))},text:function(e){return arguments.length?this.each(null==e?Z:("function"==typeof e?function(e){return function(){var t=e.apply(this,arguments);this.textContent=null==t?"":t}}:function(e){return function(){this.textContent=e}})(e)):this.node().textContent},html:function(e){return arguments.length?this.each(null==e?Y:("function"==typeof e?function(e){return function(){var t=e.apply(this,arguments);this.innerHTML=null==t?"":t}}:function(e){return function(){this.innerHTML=e}})(e)):this.node().innerHTML},raise:function(){return this.each(Q)},lower:function(){return this.each(X)},append:function(e){var t="function"==typeof e?e:G(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})},insert:function(e,t){var n="function"==typeof e?e:G(e),i=null==t?K:"function"==typeof t?t:_(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),i.apply(this,arguments)||null)})},remove:function(){return this.each(ee)},clone:function(e){return this.select(e?en:et)},datum:function(e){return arguments.length?this.property("__data__",e):this.node().__data__},on:function(e,t,n){var i,r,o=(e+"").trim().split(/^|\s+/).map(function(e){var t="",n=e.indexOf(".");return n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),{type:e,name:t}}),s=o.length;if(arguments.length<2){var a=this.node().__on;if(a){for(var l,c=0,h=a.length;c<h;++c)for(i=0,l=a[c];i<s;++i)if((r=o[i]).type===l.type&&r.name===l.name)return l.value}return}for(i=0,a=t?er:ei;i<s;++i)this.each(a(o[i],t,n));return this},dispatch:function(e,t){return this.each(("function"==typeof t?function(e,t){return function(){return eo(this,e,t.apply(this,arguments))}}:function(e,t){return function(){return eo(this,e,t)}})(e,t))},[Symbol.iterator]:function*(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var i,r=e[t],o=0,s=r.length;o<s;++o)(i=r[o])&&(yield i)}};let eu={passive:!1},ed={capture:!0,passive:!1};function ef(e){e.stopImmediatePropagation()}function ep(e){e.preventDefault(),e.stopImmediatePropagation()}function em(e){var t=e.document.documentElement,n=ec(e).on("dragstart.drag",ep,ed);"onselectstart"in t?n.on("selectstart.drag",ep,ed):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function eg(e,t){var n=e.document.documentElement,i=ec(e).on("dragstart.drag",null);t&&(i.on("click.drag",ep,ed),setTimeout(function(){i.on("click.drag",null)},0)),"onselectstart"in n?i.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var ev=e=>()=>e;function eb(e,{sourceEvent:t,subject:n,target:i,identifier:r,active:o,x:s,y:a,dx:l,dy:c,dispatch:h}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:i,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:o,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:h}})}function ey(e){return!e.ctrlKey&&!e.button}function ex(){return this.parentNode}function ew(e,t){return null==t?{x:e.x,y:e.y}:t}function ek(){return navigator.maxTouchPoints||"ontouchstart"in this}function e_(){var e,t,n,i,r=ey,o=ex,s=ew,a=ek,l={},c=y("start","drag","end"),h=0,u=0;function d(e){e.on("mousedown.drag",f).filter(a).on("touchstart.drag",g).on("touchmove.drag",v,eu).on("touchend.drag touchcancel.drag",b).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function f(s,a){if(!i&&r.call(this,s,a)){var l=x(this,o.call(this,s,a),s,a,"mouse");l&&(ec(s.view).on("mousemove.drag",p,ed).on("mouseup.drag",m,ed),em(s.view),ef(s),n=!1,e=s.clientX,t=s.clientY,l("start",s))}}function p(i){if(ep(i),!n){var r=i.clientX-e,o=i.clientY-t;n=r*r+o*o>u}l.mouse("drag",i)}function m(e){ec(e.view).on("mousemove.drag mouseup.drag",null),eg(e.view,n),ep(e),l.mouse("end",e)}function g(e,t){if(r.call(this,e,t)){var n,i,s=e.changedTouches,a=o.call(this,e,t),l=s.length;for(n=0;n<l;++n)(i=x(this,a,e,t,s[n].identifier,s[n]))&&(ef(e),i("start",e,s[n]))}}function v(e){var t,n,i=e.changedTouches,r=i.length;for(t=0;t<r;++t)(n=l[i[t].identifier])&&(ep(e),n("drag",e,i[t]))}function b(e){var t,n,r=e.changedTouches,o=r.length;for(i&&clearTimeout(i),i=setTimeout(function(){i=null},500),t=0;t<o;++t)(n=l[r[t].identifier])&&(ef(e),n("end",e,r[t]))}function x(e,t,n,i,r,o){var a,u,f,p=c.copy(),m=eh(o||n,t);if(null!=(f=s.call(e,new eb("beforestart",{sourceEvent:n,target:d,identifier:r,active:h,x:m[0],y:m[1],dx:0,dy:0,dispatch:p}),i)))return a=f.x-m[0]||0,u=f.y-m[1]||0,function n(o,s,c){var g,v=m;switch(o){case"start":l[r]=n,g=h++;break;case"end":delete l[r],--h;case"drag":m=eh(c||s,t),g=h}p.call(o,e,new eb(o,{sourceEvent:s,subject:f,target:d,identifier:r,active:g,x:m[0]+a,y:m[1]+u,dx:m[0]-v[0],dy:m[1]-v[1],dispatch:p}),i)}}return d.filter=function(e){return arguments.length?(r="function"==typeof e?e:ev(!!e),d):r},d.container=function(e){return arguments.length?(o="function"==typeof e?e:ev(e),d):o},d.subject=function(e){return arguments.length?(s="function"==typeof e?e:ev(e),d):s},d.touchable=function(e){return arguments.length?(a="function"==typeof e?e:ev(!!e),d):a},d.on=function(){var e=c.on.apply(c,arguments);return e===c?d:e},d.clickDistance=function(e){return arguments.length?(u=(e=+e)*e,d):Math.sqrt(u)},d}function ez(e){return((e=Math.exp(e))+1/e)/2}eb.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};var eM,eS,eC=function e(t,n,i){function r(e,r){var o,s,a=e[0],l=e[1],c=e[2],h=r[0],u=r[1],d=r[2],f=h-a,p=u-l,m=f*f+p*p;if(m<1e-12)s=Math.log(d/c)/t,o=function(e){return[a+e*f,l+e*p,c*Math.exp(t*e*s)]};else{var g=Math.sqrt(m),v=(d*d-c*c+i*m)/(2*c*n*g),b=(d*d-c*c-i*m)/(2*d*n*g),y=Math.log(Math.sqrt(v*v+1)-v);s=(Math.log(Math.sqrt(b*b+1)-b)-y)/t,o=function(e){var i,r,o=e*s,h=ez(y),u=c/(n*g)*(((i=Math.exp(2*(i=t*o+y)))-1)/(i+1)*h-((r=Math.exp(r=y))-1/r)/2);return[a+u*f,l+u*p,c*h/ez(t*o+y)]}}return o.duration=1e3*s*t/Math.SQRT2,o}return r.rho=function(t){var n=Math.max(.001,+t),i=n*n;return e(n,i,i*i)},r}(Math.SQRT2,2,4),eT=0,eE=0,eA=0,eO=0,ej=0,eP=0,eI="object"==typeof performance&&performance.now?performance:Date,e$="object"==typeof window&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function eN(){return ej||(e$(eL),ej=eI.now()+eP)}function eL(){ej=0}function eD(){this._call=this._time=this._next=null}function eH(e,t,n){var i=new eD;return i.restart(e,t,n),i}function eR(){ej=(eO=eI.now())+eP,eT=eE=0;try{!function(){eN(),++eT;for(var e,t=eM;t;)(e=ej-t._time)>=0&&t._call.call(void 0,e),t=t._next;--eT}()}finally{eT=0,function(){for(var e,t,n=eM,i=1/0;n;)n._call?(i>n._time&&(i=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:eM=t);eS=e,eV(i)}(),ej=0}}function eB(){var e=eI.now(),t=e-eO;t>1e3&&(eP-=t,eO=e)}function eV(e){!eT&&(eE&&(eE=clearTimeout(eE)),e-ej>24?(e<1/0&&(eE=setTimeout(eR,e-eI.now()-eP)),eA&&(eA=clearInterval(eA))):(eA||(eO=eI.now(),eA=setInterval(eB,1e3)),eT=1,e$(eR)))}function eF(e,t,n){var i=new eD;return t=null==t?0:+t,i.restart(n=>{i.stop(),e(n+t)},t,n),i}eD.prototype=eH.prototype={constructor:eD,restart:function(e,t,n){if("function"!=typeof e)throw TypeError("callback is not a function");n=(null==n?eN():+n)+(null==t?0:+t),this._next||eS===this||(eS?eS._next=this:eM=this,eS=this),this._call=e,this._time=n,eV()},stop:function(){this._call&&(this._call=null,this._time=1/0,eV())}};var eU=y("start","end","cancel","interrupt"),eW=[];function eq(e,t,n,i,r,o){var s=e.__transition;if(s){if(n in s)return}else e.__transition={};!function(e,t,n){var i,r=e.__transition;function o(l){var c,h,u,d;if(1!==n.state)return a();for(c in r)if((d=r[c]).name===n.name){if(3===d.state)return eF(o);4===d.state?(d.state=6,d.timer.stop(),d.on.call("interrupt",e,e.__data__,d.index,d.group),delete r[c]):+c<t&&(d.state=6,d.timer.stop(),d.on.call("cancel",e,e.__data__,d.index,d.group),delete r[c])}if(eF(function(){3===n.state&&(n.state=4,n.timer.restart(s,n.delay,n.time),s(l))}),n.state=2,n.on.call("start",e,e.__data__,n.index,n.group),2===n.state){for(c=0,n.state=3,i=Array(u=n.tween.length),h=-1;c<u;++c)(d=n.tween[c].value.call(e,e.__data__,n.index,n.group))&&(i[++h]=d);i.length=h+1}}function s(t){for(var r=t<n.duration?n.ease.call(null,t/n.duration):(n.timer.restart(a),n.state=5,1),o=-1,s=i.length;++o<s;)i[o].call(e,r);5===n.state&&(n.on.call("end",e,e.__data__,n.index,n.group),a())}function a(){for(var i in n.state=6,n.timer.stop(),delete r[t],r)return;delete e.__transition}r[t]=n,n.timer=eH(function(e){n.state=1,n.timer.restart(o,n.delay,n.time),n.delay<=e&&o(e-n.delay)},0,n.time)}(e,n,{name:t,index:i,group:r,on:eU,tween:eW,time:o.time,delay:o.delay,duration:o.duration,ease:o.ease,timer:null,state:0})}function eJ(e,t){var n=eY(e,t);if(n.state>0)throw Error("too late; already scheduled");return n}function eZ(e,t){var n=eY(e,t);if(n.state>3)throw Error("too late; already running");return n}function eY(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw Error("transition not found");return n}function eQ(e,t){var n,i,r,o=e.__transition,s=!0;if(o){for(r in t=null==t?null:t+"",o){if((n=o[r]).name!==t){s=!1;continue}i=n.state>2&&n.state<5,n.state=6,n.timer.stop(),n.on.call(i?"interrupt":"cancel",e,e.__data__,n.index,n.group),delete o[r]}s&&delete e.__transition}}function eX(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}var eG=180/Math.PI,eK={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function e0(e,t,n,i,r,o){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*i)&&(n-=e*l,i-=t*l),(a=Math.sqrt(n*n+i*i))&&(n/=a,i/=a,l/=a),e*i<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:o,rotate:Math.atan2(t,e)*eG,skewX:Math.atan(l)*eG,scaleX:s,scaleY:a}}function e1(e,t,n,i){function r(e){return e.length?e.pop()+" ":""}return function(o,s){var a,l,c,h,u=[],d=[];return o=e(o),s=e(s),!function(e,i,r,o,s,a){if(e!==r||i!==o){var l=s.push("translate(",null,t,null,n);a.push({i:l-4,x:eX(e,r)},{i:l-2,x:eX(i,o)})}else(r||o)&&s.push("translate("+r+t+o+n)}(o.translateX,o.translateY,s.translateX,s.translateY,u,d),(a=o.rotate)!==(l=s.rotate)?(a-l>180?l+=360:l-a>180&&(a+=360),d.push({i:u.push(r(u)+"rotate(",null,i)-2,x:eX(a,l)})):l&&u.push(r(u)+"rotate("+l+i),(c=o.skewX)!==(h=s.skewX)?d.push({i:u.push(r(u)+"skewX(",null,i)-2,x:eX(c,h)}):h&&u.push(r(u)+"skewX("+h+i),!function(e,t,n,i,o,s){if(e!==n||t!==i){var a=o.push(r(o)+"scale(",null,",",null,")");s.push({i:a-4,x:eX(e,n)},{i:a-2,x:eX(t,i)})}else(1!==n||1!==i)&&o.push(r(o)+"scale("+n+","+i+")")}(o.scaleX,o.scaleY,s.scaleX,s.scaleY,u,d),o=s=null,function(e){for(var t,n=-1,i=d.length;++n<i;)u[(t=d[n]).i]=t.x(e);return u.join("")}}}var e3=e1(function(e){let t=new("function"==typeof DOMMatrix?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?eK:e0(t.a,t.b,t.c,t.d,t.e,t.f)},"px, ","px)","deg)"),e8=e1(function(e){return null==e?eK:(h||(h=document.createElementNS("http://www.w3.org/2000/svg","g")),h.setAttribute("transform",e),e=h.transform.baseVal.consolidate())?e0((e=e.matrix).a,e.b,e.c,e.d,e.e,e.f):eK},", ",")",")");function e4(e,t,n){var i=e._id;return e.each(function(){var e=eZ(this,i);(e.value||(e.value={}))[t]=n.apply(this,arguments)}),function(e){return eY(e,i).value[t]}}function e5(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function e2(e,t){var n=Object.create(e.prototype);for(var i in t)n[i]=t[i];return n}function e7(){}var e6="\\s*([+-]?\\d+)\\s*",e9="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",te="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",tt=/^#([0-9a-f]{3,8})$/,tn=RegExp(`^rgb\\(${e6},${e6},${e6}\\)$`),ti=RegExp(`^rgb\\(${te},${te},${te}\\)$`),tr=RegExp(`^rgba\\(${e6},${e6},${e6},${e9}\\)$`),to=RegExp(`^rgba\\(${te},${te},${te},${e9}\\)$`),ts=RegExp(`^hsl\\(${e9},${te},${te}\\)$`),ta=RegExp(`^hsla\\(${e9},${te},${te},${e9}\\)$`),tl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};function tc(){return this.rgb().formatHex()}function th(){return this.rgb().formatRgb()}function tu(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=tt.exec(e))?(n=t[1].length,t=parseInt(t[1],16),6===n?td(t):3===n?new tm(t>>8&15|t>>4&240,t>>4&15|240&t,(15&t)<<4|15&t,1):8===n?tf(t>>24&255,t>>16&255,t>>8&255,(255&t)/255):4===n?tf(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|240&t,((15&t)<<4|15&t)/255):null):(t=tn.exec(e))?new tm(t[1],t[2],t[3],1):(t=ti.exec(e))?new tm(255*t[1]/100,255*t[2]/100,255*t[3]/100,1):(t=tr.exec(e))?tf(t[1],t[2],t[3],t[4]):(t=to.exec(e))?tf(255*t[1]/100,255*t[2]/100,255*t[3]/100,t[4]):(t=ts.exec(e))?tw(t[1],t[2]/100,t[3]/100,1):(t=ta.exec(e))?tw(t[1],t[2]/100,t[3]/100,t[4]):tl.hasOwnProperty(e)?td(tl[e]):"transparent"===e?new tm(NaN,NaN,NaN,0):null}function td(e){return new tm(e>>16&255,e>>8&255,255&e,1)}function tf(e,t,n,i){return i<=0&&(e=t=n=NaN),new tm(e,t,n,i)}function tp(e,t,n,i){var r;return 1==arguments.length?((r=e)instanceof e7||(r=tu(r)),r)?new tm((r=r.rgb()).r,r.g,r.b,r.opacity):new tm:new tm(e,t,n,null==i?1:i)}function tm(e,t,n,i){this.r=+e,this.g=+t,this.b=+n,this.opacity=+i}function tg(){return`#${tx(this.r)}${tx(this.g)}${tx(this.b)}`}function tv(){let e=tb(this.opacity);return`${1===e?"rgb(":"rgba("}${ty(this.r)}, ${ty(this.g)}, ${ty(this.b)}${1===e?")":`, ${e})`}`}function tb(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function ty(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function tx(e){return((e=ty(e))<16?"0":"")+e.toString(16)}function tw(e,t,n,i){return i<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new t_(e,t,n,i)}function tk(e){if(e instanceof t_)return new t_(e.h,e.s,e.l,e.opacity);if(e instanceof e7||(e=tu(e)),!e)return new t_;if(e instanceof t_)return e;var t=(e=e.rgb()).r/255,n=e.g/255,i=e.b/255,r=Math.min(t,n,i),o=Math.max(t,n,i),s=NaN,a=o-r,l=(o+r)/2;return a?(s=t===o?(n-i)/a+(n<i)*6:n===o?(i-t)/a+2:(t-n)/a+4,a/=l<.5?o+r:2-o-r,s*=60):a=l>0&&l<1?0:s,new t_(s,a,l,e.opacity)}function t_(e,t,n,i){this.h=+e,this.s=+t,this.l=+n,this.opacity=+i}function tz(e){return(e=(e||0)%360)<0?e+360:e}function tM(e){return Math.max(0,Math.min(1,e||0))}function tS(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}function tC(e,t,n,i,r){var o=e*e,s=o*e;return((1-3*e+3*o-s)*t+(4-6*o+3*s)*n+(1+3*e+3*o-3*s)*i+s*r)/6}e5(e7,tu,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:tc,formatHex:tc,formatHex8:function(){return this.rgb().formatHex8()},formatHsl:function(){return tk(this).formatHsl()},formatRgb:th,toString:th}),e5(tm,tp,e2(e7,{brighter(e){return e=null==e?1.4285714285714286:Math.pow(1.4285714285714286,e),new tm(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=null==e?.7:Math.pow(.7,e),new tm(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new tm(ty(this.r),ty(this.g),ty(this.b),tb(this.opacity))},displayable(){return -.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:tg,formatHex:tg,formatHex8:function(){return`#${tx(this.r)}${tx(this.g)}${tx(this.b)}${tx((isNaN(this.opacity)?1:this.opacity)*255)}`},formatRgb:tv,toString:tv})),e5(t_,function(e,t,n,i){return 1==arguments.length?tk(e):new t_(e,t,n,null==i?1:i)},e2(e7,{brighter(e){return e=null==e?1.4285714285714286:Math.pow(1.4285714285714286,e),new t_(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=null==e?.7:Math.pow(.7,e),new t_(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,i=n+(n<.5?n:1-n)*t,r=2*n-i;return new tm(tS(e>=240?e-240:e+120,r,i),tS(e,r,i),tS(e<120?e+240:e-120,r,i),this.opacity)},clamp(){return new t_(tz(this.h),tM(this.s),tM(this.l),tb(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=tb(this.opacity);return`${1===e?"hsl(":"hsla("}${tz(this.h)}, ${100*tM(this.s)}%, ${100*tM(this.l)}%${1===e?")":`, ${e})`}`}}));var tT=e=>()=>e;function tE(e,t){var n=t-e;return n?function(t){return e+t*n}:tT(isNaN(e)?t:e)}var tA=function e(t){var n,i=1==(n=+(n=t))?tE:function(e,t){var i,r,o;return t-e?(i=e,r=t,i=Math.pow(i,o=n),r=Math.pow(r,o)-i,o=1/o,function(e){return Math.pow(i+e*r,o)}):tT(isNaN(e)?t:e)};function r(e,t){var n=i((e=tp(e)).r,(t=tp(t)).r),r=i(e.g,t.g),o=i(e.b,t.b),s=tE(e.opacity,t.opacity);return function(t){return e.r=n(t),e.g=r(t),e.b=o(t),e.opacity=s(t),e+""}}return r.gamma=e,r}(1);function tO(e){return function(t){var n,i,r=t.length,o=Array(r),s=Array(r),a=Array(r);for(n=0;n<r;++n)i=tp(t[n]),o[n]=i.r||0,s[n]=i.g||0,a[n]=i.b||0;return o=e(o),s=e(s),a=e(a),i.opacity=1,function(e){return i.r=o(e),i.g=s(e),i.b=a(e),i+""}}}tO(function(e){var t=e.length-1;return function(n){var i=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[i],o=e[i+1],s=i>0?e[i-1]:2*r-o,a=i<t-1?e[i+2]:2*o-r;return tC((n-i/t)*t,s,r,o,a)}}),tO(function(e){var t=e.length;return function(n){var i=Math.floor(((n%=1)<0?++n:n)*t),r=e[(i+t-1)%t],o=e[i%t],s=e[(i+1)%t],a=e[(i+2)%t];return tC((n-i/t)*t,r,o,s,a)}});var tj=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,tP=RegExp(tj.source,"g");function tI(e,t){var n,i,r,o,s,a=tj.lastIndex=tP.lastIndex=0,l=-1,c=[],h=[];for(e+="",t+="";(r=tj.exec(e))&&(o=tP.exec(t));)(s=o.index)>a&&(s=t.slice(a,s),c[l]?c[l]+=s:c[++l]=s),(r=r[0])===(o=o[0])?c[l]?c[l]+=o:c[++l]=o:(c[++l]=null,h.push({i:l,x:eX(r,o)})),a=tP.lastIndex;return a<t.length&&(s=t.slice(a),c[l]?c[l]+=s:c[++l]=s),c.length<2?h[0]?(n=h[0].x,function(e){return n(e)+""}):(i=t,function(){return i}):(t=h.length,function(e){for(var n,i=0;i<t;++i)c[(n=h[i]).i]=n.x(e);return c.join("")})}function t$(e,t){var n;return("number"==typeof t?eX:t instanceof tu?tA:(n=tu(t))?(t=n,tA):tI)(e,t)}var tN=el.prototype.constructor;function tL(e){return function(){this.style.removeProperty(e)}}var tD=0;function tH(e,t,n,i){this._groups=e,this._parents=t,this._name=n,this._id=i}var tR=el.prototype;tH.prototype=(function(e){return el().transition(e)}).prototype={constructor:tH,select:function(e){var t=this._name,n=this._id;"function"!=typeof e&&(e=_(e));for(var i=this._groups,r=i.length,o=Array(r),s=0;s<r;++s)for(var a,l,c=i[s],h=c.length,u=o[s]=Array(h),d=0;d<h;++d)(a=c[d])&&(l=e.call(a,a.__data__,d,c))&&("__data__"in a&&(l.__data__=a.__data__),u[d]=l,eq(u[d],t,n,d,u,eY(a,n)));return new tH(o,this._parents,t,n)},selectAll:function(e){var t=this._name,n=this._id;"function"!=typeof e&&(e=M(e));for(var i=this._groups,r=i.length,o=[],s=[],a=0;a<r;++a)for(var l,c=i[a],h=c.length,u=0;u<h;++u)if(l=c[u]){for(var d,f=e.call(l,l.__data__,u,c),p=eY(l,n),m=0,g=f.length;m<g;++m)(d=f[m])&&eq(d,t,n,m,f,p);o.push(f),s.push(l)}return new tH(o,s,t,n)},selectChild:tR.selectChild,selectChildren:tR.selectChildren,filter:function(e){"function"!=typeof e&&(e=S(e));for(var t=this._groups,n=t.length,i=Array(n),r=0;r<n;++r)for(var o,s=t[r],a=s.length,l=i[r]=[],c=0;c<a;++c)(o=s[c])&&e.call(o,o.__data__,c,s)&&l.push(o);return new tH(i,this._parents,this._name,this._id)},merge:function(e){if(e._id!==this._id)throw Error();for(var t=this._groups,n=e._groups,i=t.length,r=n.length,o=Math.min(i,r),s=Array(i),a=0;a<o;++a)for(var l,c=t[a],h=n[a],u=c.length,d=s[a]=Array(u),f=0;f<u;++f)(l=c[f]||h[f])&&(d[f]=l);for(;a<i;++a)s[a]=t[a];return new tH(s,this._parents,this._name,this._id)},selection:function(){return new tN(this._groups,this._parents)},transition:function(){for(var e=this._name,t=this._id,n=++tD,i=this._groups,r=i.length,o=0;o<r;++o)for(var s,a=i[o],l=a.length,c=0;c<l;++c)if(s=a[c]){var h=eY(s,t);eq(s,e,n,c,a,{time:h.time+h.delay+h.duration,delay:0,duration:h.duration,ease:h.ease})}return new tH(i,this._parents,e,n)},call:tR.call,nodes:tR.nodes,node:tR.node,size:tR.size,empty:tR.empty,each:tR.each,on:function(e,t){var n,i,r,o=this._id;return arguments.length<2?eY(this.node(),o).on.on(e):this.each((r=(e+"").trim().split(/^|\s+/).every(function(e){var t=e.indexOf(".");return t>=0&&(e=e.slice(0,t)),!e||"start"===e})?eJ:eZ,function(){var s=r(this,o),a=s.on;a!==n&&(i=(n=a).copy()).on(e,t),s.on=i}))},attr:function(e,t){var n=R(e),i="transform"===n?e8:t$;return this.attrTween(e,"function"==typeof t?(n.local?function(e,t,n){var i,r,o;return function(){var s,a,l=n(this);return null==l?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local))===(a=l+"")?null:s===i&&a===r?o:(r=a,o=t(i=s,l))}}:function(e,t,n){var i,r,o;return function(){var s,a,l=n(this);return null==l?void this.removeAttribute(e):(s=this.getAttribute(e))===(a=l+"")?null:s===i&&a===r?o:(r=a,o=t(i=s,l))}})(n,i,e4(this,"attr."+e,t)):null==t?(n.local?function(e){return function(){this.removeAttributeNS(e.space,e.local)}}:function(e){return function(){this.removeAttribute(e)}})(n):(n.local?function(e,t,n){var i,r,o=n+"";return function(){var s=this.getAttributeNS(e.space,e.local);return s===o?null:s===i?r:r=t(i=s,n)}}:function(e,t,n){var i,r,o=n+"";return function(){var s=this.getAttribute(e);return s===o?null:s===i?r:r=t(i=s,n)}})(n,i,t))},attrTween:function(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(null==t)return this.tween(n,null);if("function"!=typeof t)throw Error();var i=R(e);return this.tween(n,(i.local?function(e,t){var n,i;function r(){var r=t.apply(this,arguments);return r!==i&&(n=(i=r)&&function(t){this.setAttributeNS(e.space,e.local,r.call(this,t))}),n}return r._value=t,r}:function(e,t){var n,i;function r(){var r=t.apply(this,arguments);return r!==i&&(n=(i=r)&&function(t){this.setAttribute(e,r.call(this,t))}),n}return r._value=t,r})(i,t))},style:function(e,t,n){var i,r,o,s,a,l,c,h,u,d,f,p,m,g,v,b,y,x,w,k,_,z="transform"==(e+="")?e3:t$;return null==t?this.styleTween(e,(i=e,function(){var e=V(this,i),t=(this.style.removeProperty(i),V(this,i));return e===t?null:e===r&&t===o?s:s=z(r=e,o=t)})).on("end.style."+e,tL(e)):"function"==typeof t?this.styleTween(e,(a=e,l=e4(this,"style."+e,t),function(){var e=V(this,a),t=l(this),n=t+"";return null==t&&(this.style.removeProperty(a),n=t=V(this,a)),e===n?null:e===c&&n===h?u:(h=n,u=z(c=e,t))})).each((d=this._id,y="end."+(b="style."+(f=e)),function(){var e=eZ(this,d),t=e.on,n=null==e.value[b]?v||(v=tL(f)):void 0;(t!==p||g!==n)&&(m=(p=t).copy()).on(y,g=n),e.on=m})):this.styleTween(e,(x=e,_=t+"",function(){var e=V(this,x);return e===_?null:e===w?k:k=z(w=e,t)}),n).on("end.style."+e,null)},styleTween:function(e,t,n){var i="style."+(e+="");if(arguments.length<2)return(i=this.tween(i))&&i._value;if(null==t)return this.tween(i,null);if("function"!=typeof t)throw Error();return this.tween(i,function(e,t,n){var i,r;function o(){var o=t.apply(this,arguments);return o!==r&&(i=(r=o)&&function(t){this.style.setProperty(e,o.call(this,t),n)}),i}return o._value=t,o}(e,t,null==n?"":n))},text:function(e){var t,n;return this.tween("text","function"==typeof e?(t=e4(this,"text",e),function(){var e=t(this);this.textContent=null==e?"":e}):(n=null==e?"":e+"",function(){this.textContent=n}))},textTween:function(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(null==e)return this.tween(t,null);if("function"!=typeof e)throw Error();return this.tween(t,function(e){var t,n;function i(){var i=e.apply(this,arguments);return i!==n&&(t=(n=i)&&function(e){this.textContent=i.call(this,e)}),t}return i._value=e,i}(e))},remove:function(){var e;return this.on("end.remove",(e=this._id,function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}))},tween:function(e,t){var n=this._id;if(e+="",arguments.length<2){for(var i,r=eY(this.node(),n).tween,o=0,s=r.length;o<s;++o)if((i=r[o]).name===e)return i.value;return null}return this.each((null==t?function(e,t){var n,i;return function(){var r=eZ(this,e),o=r.tween;if(o!==n){i=n=o;for(var s=0,a=i.length;s<a;++s)if(i[s].name===t){(i=i.slice()).splice(s,1);break}}r.tween=i}}:function(e,t,n){var i,r;if("function"!=typeof n)throw Error();return function(){var o=eZ(this,e),s=o.tween;if(s!==i){r=(i=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}o.tween=r}})(n,e,t))},delay:function(e){var t=this._id;return arguments.length?this.each(("function"==typeof e?function(e,t){return function(){eJ(this,e).delay=+t.apply(this,arguments)}}:function(e,t){return t=+t,function(){eJ(this,e).delay=t}})(t,e)):eY(this.node(),t).delay},duration:function(e){var t=this._id;return arguments.length?this.each(("function"==typeof e?function(e,t){return function(){eZ(this,e).duration=+t.apply(this,arguments)}}:function(e,t){return t=+t,function(){eZ(this,e).duration=t}})(t,e)):eY(this.node(),t).duration},ease:function(e){var t=this._id;return arguments.length?this.each(function(e,t){if("function"!=typeof t)throw Error();return function(){eZ(this,e).ease=t}}(t,e)):eY(this.node(),t).ease},easeVarying:function(e){var t;if("function"!=typeof e)throw Error();return this.each((t=this._id,function(){var n=e.apply(this,arguments);if("function"!=typeof n)throw Error();eZ(this,t).ease=n}))},end:function(){var e,t,n=this,i=n._id,r=n.size();return new Promise(function(o,s){var a={value:s},l={value:function(){0==--r&&o()}};n.each(function(){var n=eZ(this,i),r=n.on;r!==e&&((t=(e=r).copy())._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),n.on=t}),0===r&&o()})},[Symbol.iterator]:tR[Symbol.iterator]};var tB={time:null,delay:0,duration:250,ease:function(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}};el.prototype.interrupt=function(e){return this.each(function(){eQ(this,e)})},el.prototype.transition=function(e){var t,n;e instanceof tH?(t=e._id,e=e._name):(t=++tD,(n=tB).time=eN(),e=null==e?null:e+"");for(var i=this._groups,r=i.length,o=0;o<r;++o)for(var s,a=i[o],l=a.length,c=0;c<l;++c)(s=a[c])&&eq(s,e,t,c,a,n||function(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw Error(`transition ${t} not found`);return n}(s,t));return new tH(i,this._parents,e,t)};var tV=e=>()=>e;function tF(e,{sourceEvent:t,target:n,transform:i,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:i,enumerable:!0,configurable:!0},_:{value:r}})}function tU(e,t,n){this.k=e,this.x=t,this.y=n}tU.prototype={constructor:tU,scale:function(e){return 1===e?this:new tU(this.k*e,this.x,this.y)},translate:function(e,t){return 0===e&0===t?this:new tU(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var tW=new tU(1,0,0);function tq(e){for(;!e.__zoom;)if(!(e=e.parentNode))return tW;return e.__zoom}function tJ(e){e.stopImmediatePropagation()}function tZ(e){e.preventDefault(),e.stopImmediatePropagation()}function tY(e){return(!e.ctrlKey||"wheel"===e.type)&&!e.button}function tQ(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e).hasAttribute("viewBox")?[[(e=e.viewBox.baseVal).x,e.y],[e.x+e.width,e.y+e.height]]:[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]:[[0,0],[e.clientWidth,e.clientHeight]]}function tX(){return this.__zoom||tW}function tG(e){return-e.deltaY*(1===e.deltaMode?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function tK(){return navigator.maxTouchPoints||"ontouchstart"in this}function t0(e,t,n){var i=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],o=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>i?(i+r)/2:Math.min(0,i)||Math.max(0,r),s>o?(o+s)/2:Math.min(0,o)||Math.max(0,s))}function t1(){var e,t,n,i=tY,r=tQ,o=t0,s=tG,a=tK,l=[0,1/0],c=[[-1/0,-1/0],[1/0,1/0]],h=250,u=eC,d=y("start","zoom","end"),f=0,p=10;function m(e){e.property("__zoom",tX).on("wheel.zoom",_,{passive:!1}).on("mousedown.zoom",z).on("dblclick.zoom",M).filter(a).on("touchstart.zoom",S).on("touchmove.zoom",C).on("touchend.zoom touchcancel.zoom",T).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(e,t){return(t=Math.max(l[0],Math.min(l[1],t)))===e.k?e:new tU(t,e.x,e.y)}function v(e,t,n){var i=t[0]-n[0]*e.k,r=t[1]-n[1]*e.k;return i===e.x&&r===e.y?e:new tU(e.k,i,r)}function b(e){return[(+e[0][0]+ +e[1][0])/2,(+e[0][1]+ +e[1][1])/2]}function x(e,t,n,i){e.on("start.zoom",function(){w(this,arguments).event(i).start()}).on("interrupt.zoom end.zoom",function(){w(this,arguments).event(i).end()}).tween("zoom",function(){var e=arguments,o=w(this,e).event(i),s=r.apply(this,e),a=null==n?b(s):"function"==typeof n?n.apply(this,e):n,l=Math.max(s[1][0]-s[0][0],s[1][1]-s[0][1]),c=this.__zoom,h="function"==typeof t?t.apply(this,e):t,d=u(c.invert(a).concat(l/c.k),h.invert(a).concat(l/h.k));return function(e){if(1===e)e=h;else{var t=d(e),n=l/t[2];e=new tU(n,a[0]-t[0]*n,a[1]-t[1]*n)}o.zoom(null,e)}})}function w(e,t,n){return!n&&e.__zooming||new k(e,t)}function k(e,t){this.that=e,this.args=t,this.active=0,this.sourceEvent=null,this.extent=r.apply(e,t),this.taps=0}function _(e,...t){if(i.apply(this,arguments)){var n=w(this,t).event(e),r=this.__zoom,a=Math.max(l[0],Math.min(l[1],r.k*Math.pow(2,s.apply(this,arguments)))),h=eh(e);if(n.wheel)(n.mouse[0][0]!==h[0]||n.mouse[0][1]!==h[1])&&(n.mouse[1]=r.invert(n.mouse[0]=h)),clearTimeout(n.wheel);else{if(r.k===a)return;n.mouse=[h,r.invert(h)],eQ(this),n.start()}tZ(e),n.wheel=setTimeout(function(){n.wheel=null,n.end()},150),n.zoom("mouse",o(v(g(r,a),n.mouse[0],n.mouse[1]),n.extent,c))}}function z(e,...t){if(!n&&i.apply(this,arguments)){var r=e.currentTarget,s=w(this,t,!0).event(e),a=ec(e.view).on("mousemove.zoom",function(e){if(tZ(e),!s.moved){var t=e.clientX-h,n=e.clientY-u;s.moved=t*t+n*n>f}s.event(e).zoom("mouse",o(v(s.that.__zoom,s.mouse[0]=eh(e,r),s.mouse[1]),s.extent,c))},!0).on("mouseup.zoom",function(e){a.on("mousemove.zoom mouseup.zoom",null),eg(e.view,s.moved),tZ(e),s.event(e).end()},!0),l=eh(e,r),h=e.clientX,u=e.clientY;em(e.view),tJ(e),s.mouse=[l,this.__zoom.invert(l)],eQ(this),s.start()}}function M(e,...t){if(i.apply(this,arguments)){var n=this.__zoom,s=eh(e.changedTouches?e.changedTouches[0]:e,this),a=n.invert(s),l=n.k*(e.shiftKey?.5:2),u=o(v(g(n,l),s,a),r.apply(this,t),c);tZ(e),h>0?ec(this).transition().duration(h).call(x,u,s,e):ec(this).call(m.transform,u,s,e)}}function S(n,...r){if(i.apply(this,arguments)){var o,s,a,l,c=n.touches,h=c.length,u=w(this,r,n.changedTouches.length===h).event(n);for(tJ(n),s=0;s<h;++s)l=[l=eh(a=c[s],this),this.__zoom.invert(l),a.identifier],u.touch0?u.touch1||u.touch0[2]===l[2]||(u.touch1=l,u.taps=0):(u.touch0=l,o=!0,u.taps=1+!!e);e&&(e=clearTimeout(e)),o&&(u.taps<2&&(t=l[0],e=setTimeout(function(){e=null},500)),eQ(this),u.start())}}function C(e,...t){if(this.__zooming){var n,i,r,s,a=w(this,t).event(e),l=e.changedTouches,h=l.length;for(tZ(e),n=0;n<h;++n)r=eh(i=l[n],this),a.touch0&&a.touch0[2]===i.identifier?a.touch0[0]=r:a.touch1&&a.touch1[2]===i.identifier&&(a.touch1[0]=r);if(i=a.that.__zoom,a.touch1){var u=a.touch0[0],d=a.touch0[1],f=a.touch1[0],p=a.touch1[1],m=(m=f[0]-u[0])*m+(m=f[1]-u[1])*m,b=(b=p[0]-d[0])*b+(b=p[1]-d[1])*b;i=g(i,Math.sqrt(m/b)),r=[(u[0]+f[0])/2,(u[1]+f[1])/2],s=[(d[0]+p[0])/2,(d[1]+p[1])/2]}else{if(!a.touch0)return;r=a.touch0[0],s=a.touch0[1]}a.zoom("touch",o(v(i,r,s),a.extent,c))}}function T(e,...i){if(this.__zooming){var r,o,s=w(this,i).event(e),a=e.changedTouches,l=a.length;for(tJ(e),n&&clearTimeout(n),n=setTimeout(function(){n=null},500),r=0;r<l;++r)o=a[r],s.touch0&&s.touch0[2]===o.identifier?delete s.touch0:s.touch1&&s.touch1[2]===o.identifier&&delete s.touch1;if(s.touch1&&!s.touch0&&(s.touch0=s.touch1,delete s.touch1),s.touch0)s.touch0[1]=this.__zoom.invert(s.touch0[0]);else if(s.end(),2===s.taps&&(o=eh(o,this),Math.hypot(t[0]-o[0],t[1]-o[1])<p)){var c=ec(this).on("dblclick.zoom");c&&c.apply(this,arguments)}}}return m.transform=function(e,t,n,i){var r=e.selection?e.selection():e;r.property("__zoom",tX),e!==r?x(e,t,n,i):r.interrupt().each(function(){w(this,arguments).event(i).start().zoom(null,"function"==typeof t?t.apply(this,arguments):t).end()})},m.scaleBy=function(e,t,n,i){m.scaleTo(e,function(){var e=this.__zoom.k,n="function"==typeof t?t.apply(this,arguments):t;return e*n},n,i)},m.scaleTo=function(e,t,n,i){m.transform(e,function(){var e=r.apply(this,arguments),i=this.__zoom,s=null==n?b(e):"function"==typeof n?n.apply(this,arguments):n,a=i.invert(s),l="function"==typeof t?t.apply(this,arguments):t;return o(v(g(i,l),s,a),e,c)},n,i)},m.translateBy=function(e,t,n,i){m.transform(e,function(){return o(this.__zoom.translate("function"==typeof t?t.apply(this,arguments):t,"function"==typeof n?n.apply(this,arguments):n),r.apply(this,arguments),c)},null,i)},m.translateTo=function(e,t,n,i,s){m.transform(e,function(){var e=r.apply(this,arguments),s=this.__zoom,a=null==i?b(e):"function"==typeof i?i.apply(this,arguments):i;return o(tW.translate(a[0],a[1]).scale(s.k).translate("function"==typeof t?-t.apply(this,arguments):-t,"function"==typeof n?-n.apply(this,arguments):-n),e,c)},i,s)},k.prototype={event:function(e){return e&&(this.sourceEvent=e),this},start:function(){return 1==++this.active&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(e,t){return this.mouse&&"mouse"!==e&&(this.mouse[1]=t.invert(this.mouse[0])),this.touch0&&"touch"!==e&&(this.touch0[1]=t.invert(this.touch0[0])),this.touch1&&"touch"!==e&&(this.touch1[1]=t.invert(this.touch1[0])),this.that.__zoom=t,this.emit("zoom"),this},end:function(){return 0==--this.active&&(delete this.that.__zooming,this.emit("end")),this},emit:function(e){var t=ec(this.that).datum();d.call(e,this.that,new tF(e,{sourceEvent:this.sourceEvent,target:m,type:e,transform:this.that.__zoom,dispatch:d}),t)}},m.wheelDelta=function(e){return arguments.length?(s="function"==typeof e?e:tV(+e),m):s},m.filter=function(e){return arguments.length?(i="function"==typeof e?e:tV(!!e),m):i},m.touchable=function(e){return arguments.length?(a="function"==typeof e?e:tV(!!e),m):a},m.extent=function(e){return arguments.length?(r="function"==typeof e?e:tV([[+e[0][0],+e[0][1]],[+e[1][0],+e[1][1]]]),m):r},m.scaleExtent=function(e){return arguments.length?(l[0]=+e[0],l[1]=+e[1],m):[l[0],l[1]]},m.translateExtent=function(e){return arguments.length?(c[0][0]=+e[0][0],c[1][0]=+e[1][0],c[0][1]=+e[0][1],c[1][1]=+e[1][1],m):[[c[0][0],c[0][1]],[c[1][0],c[1][1]]]},m.constrain=function(e){return arguments.length?(o=e,m):o},m.duration=function(e){return arguments.length?(h=+e,m):h},m.interpolate=function(e){return arguments.length?(u=e,m):u},m.on=function(){var e=d.on.apply(d,arguments);return e===d?m:e},m.clickDistance=function(e){return arguments.length?(f=(e=+e)*e,m):Math.sqrt(f)},m.tapDistance=function(e){return arguments.length?(p=+e,m):p},m}function t3(e,t){var n,i,r=typeof t;return null==t||"boolean"===r?tT(t):("number"===r?eX:"string"===r?(i=tu(t))?(t=i,tA):tI:t instanceof tu?tA:t instanceof Date?function(e,t){var n=new Date;return e=+e,t=+t,function(i){return n.setTime(e*(1-i)+t*i),n}}:!ArrayBuffer.isView(n=t)||n instanceof DataView?Array.isArray(t)?function(e,t){var n,i=t?t.length:0,r=e?Math.min(i,e.length):0,o=Array(r),s=Array(i);for(n=0;n<r;++n)o[n]=t3(e[n],t[n]);for(;n<i;++n)s[n]=t[n];return function(e){for(n=0;n<r;++n)s[n]=o[n](e);return s}}:"function"!=typeof t.valueOf&&"function"!=typeof t.toString||isNaN(t)?function(e,t){var n,i={},r={};for(n in(null===e||"object"!=typeof e)&&(e={}),(null===t||"object"!=typeof t)&&(t={}),t)n in e?i[n]=t3(e[n],t[n]):r[n]=t[n];return function(e){for(n in i)r[n]=i[n](e);return r}}:eX:function(e,t){t||(t=[]);var n,i=e?Math.min(t.length,e.length):0,r=t.slice();return function(o){for(n=0;n<i;++n)r[n]=e[n]*(1-o)+t[n]*o;return r}})(e,t)}tq.prototype=tU.prototype;let t8={error001:(e="react")=>`Seems like you have not used ${"svelte"===e?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:i})=>`Couldn't create edge for ${e} handle id: "${"source"===e?n:i}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},t4=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],t5=["Enter"," ","Escape"],t2={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"};(i=u||(u={})).Strict="strict",i.Loose="loose",(r=d||(d={})).Free="free",r.Vertical="vertical",r.Horizontal="horizontal",(o=f||(f={})).Partial="partial",o.Full="full";let t7={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null};(s=p||(p={})).Bezier="default",s.Straight="straight",s.Step="step",s.SmoothStep="smoothstep",s.SimpleBezier="simplebezier",(a=m||(m={})).Arrow="arrow",a.ArrowClosed="arrowclosed",(l=g||(g={})).Left="left",l.Top="top",l.Right="right",l.Bottom="bottom";let t6={[g.Left]:g.Right,[g.Right]:g.Left,[g.Top]:g.Bottom,[g.Bottom]:g.Top};function t9(e){return null===e?null:e?"valid":"invalid"}let ne=e=>!!e&&"object"==typeof e&&"id"in e&&"source"in e&&"target"in e,nt=e=>!!e&&"object"==typeof e&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),nn=e=>!!e&&"object"==typeof e&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e),ni=(e,t,n)=>{if(!e.id)return[];let i=new Set;return n.forEach(t=>{t.target===e.id&&i.add(t.source)}),t.filter(e=>i.has(e.id))},nr=(e,t=[0,0])=>{let{width:n,height:i}=n$(e),r=e.origin??t,o=n*r[0],s=i*r[1];return{x:e.position.x-o,y:e.position.y-s}},no=(e,t={nodeOrigin:[0,0]})=>0===e.length?{x:0,y:0,width:0,height:0}:ny(e.reduce((e,n)=>{let i="string"==typeof n,r=t.nodeLookup||i?void 0:n;return t.nodeLookup&&(r=i?t.nodeLookup.get(n):nn(n)?n:t.nodeLookup.get(n.id)),nv(e,r?nw(r,t.nodeOrigin):{x:0,y:0,x2:0,y2:0})},{x:1/0,y:1/0,x2:-1/0,y2:-1/0})),ns=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},i=!1;return e.forEach(e=>{(void 0===t.filter||t.filter(e))&&(n=nv(n,nw(e)),i=!0)}),i?ny(n):{x:0,y:0,width:0,height:0}},na=(e,t,[n,i,r]=[0,0,1],o=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-i)/r,c=t.width/r,h=t.height/r,u=[];for(let t of e.values()){let{measured:e,selectable:n=!0,hidden:i=!1}=t;if(s&&!n||i)continue;let r=e.width??t.width??t.initialWidth??0,d=e.height??t.height??t.initialHeight??0,{x:f,y:p}=t.internals.positionAbsolute,m=n_(a,l,c,h,f,p,r,d),g=r*d,v=o&&m>0;(!t.internals.handleBounds||v||m>=g||t.dragging)&&u.push(t)}return u},nl=(e,t)=>{let n=new Set;return e.forEach(e=>{n.add(e.id)}),t.filter(e=>n.has(e.source)||n.has(e.target))};async function nc({nodes:e,width:t,height:n,panZoom:i,minZoom:r,maxZoom:o},s){if(0===e.size)return!0;let a=nj(ns(function(e,t){let n=new Map,i=t?.nodes?new Set(t.nodes.map(e=>e.id)):null;return e.forEach(e=>{let r;if(t?.includeHiddenNodes){let{width:t,height:n}=n$(e);r=t>0&&n>0}else r=!!(e.measured.width&&e.measured.height&&!e.hidden);r&&(!i||i.has(e.id))&&n.set(e.id,e)}),n}(e,s)),t,n,s?.minZoom??r,s?.maxZoom??o,s?.padding??.1);return await i.setViewport(a,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function nh({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:i=[0,0],nodeExtent:r,onError:o}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},h=s.origin??i,u=s.extent||r;if("parent"!==s.extent||s.expandParent)a&&nI(s.extent)&&(u=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);else if(a){let e=a.measured.width,t=a.measured.height;e&&t&&(u=[[l,c],[l+e,c+t]])}else o?.("005",t8.error005());let d=nI(u)?nf(t,u,s.measured):t;return(void 0===s.measured.width||void 0===s.measured.height)&&o?.("015",t8.error015()),{position:{x:d.x-l+(s.measured.width??0)*h[0],y:d.y-c+(s.measured.height??0)*h[1]},positionAbsolute:d}}async function nu({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:i,onBeforeDelete:r}){let o=new Set(e.map(e=>e.id)),s=[];for(let e of n){if(!1===e.deletable)continue;let t=o.has(e.id),n=!t&&e.parentId&&s.find(t=>t.id===e.parentId);(t||n)&&s.push(e)}let a=new Set(t.map(e=>e.id)),l=i.filter(e=>!1!==e.deletable),c=nl(s,l);for(let e of l)a.has(e.id)&&!c.find(t=>t.id===e.id)&&c.push(e);if(!r)return{edges:c,nodes:s};let h=await r({nodes:s,edges:c});return"boolean"==typeof h?h?{edges:c,nodes:s}:{edges:[],nodes:[]}:h}let nd=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),nf=(e={x:0,y:0},t,n)=>({x:nd(e.x,t[0][0],t[1][0]-(n?.width??0)),y:nd(e.y,t[0][1],t[1][1]-(n?.height??0))});function np(e,t,n){let{width:i,height:r}=n$(n),{x:o,y:s}=n.internals.positionAbsolute;return nf(e,[[o,s],[o+i,s+r]],t)}let nm=(e,t,n)=>e<t?nd(Math.abs(e-t),1,t)/t:e>n?-nd(Math.abs(e-n),1,t)/t:0,ng=(e,t,n=15,i=40)=>[nm(e.x,i,t.width-i)*n,nm(e.y,i,t.height-i)*n],nv=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),nb=({x:e,y:t,width:n,height:i})=>({x:e,y:t,x2:e+n,y2:t+i}),ny=({x:e,y:t,x2:n,y2:i})=>({x:e,y:t,width:n-e,height:i-t}),nx=(e,t=[0,0])=>{let{x:n,y:i}=nn(e)?e.internals.positionAbsolute:nr(e,t);return{x:n,y:i,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},nw=(e,t=[0,0])=>{let{x:n,y:i}=nn(e)?e.internals.positionAbsolute:nr(e,t);return{x:n,y:i,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:i+(e.measured?.height??e.height??e.initialHeight??0)}},nk=(e,t)=>ny(nv(nb(e),nb(t))),n_=(e,t,n,i,r,o,s,a)=>Math.ceil(Math.max(0,Math.min(e+n,r+s)-Math.max(e,r))*Math.max(0,Math.min(t+i,o+a)-Math.max(t,o))),nz=(e,t)=>n_(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),nM=e=>nS(e.width)&&nS(e.height)&&nS(e.x)&&nS(e.y),nS=e=>!isNaN(e)&&isFinite(e),nC=(e,t)=>(e,t)=>{},nT=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),nE=({x:e,y:t},[n,i,r],o=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-i)/r};return o?nT(a,s):a},nA=({x:e,y:t},[n,i,r])=>({x:e*r+n,y:t*r+i});function nO(e,t){if("number"==typeof e)return Math.floor((t-t/(1+e))*.5);if("string"==typeof e&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if("string"==typeof e&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}let nj=(e,t,n,i,r,o)=>{let s=function(e,t,n){if("string"==typeof e||"number"==typeof e){let i=nO(e,n),r=nO(e,t);return{top:i,right:r,bottom:i,left:r,x:2*r,y:2*i}}if("object"==typeof e){let i=nO(e.top??e.y??0,n),r=nO(e.bottom??e.y??0,n),o=nO(e.left??e.x??0,t),s=nO(e.right??e.x??0,t);return{top:i,right:s,bottom:r,left:o,x:o+s,y:i+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}(o,t,n),a=nd(Math.min((t-s.x)/e.width,(n-s.y)/e.height),i,r),l=e.x+e.width/2,c=e.y+e.height/2,h=t/2-l*a,u=n/2-c*a,d=function(e,t,n,i,r,o){let{x:s,y:a}=nA(e,[t,n,i]),{x:l,y:c}=nA({x:e.x+e.width,y:e.y+e.height},[t,n,i]);return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(r-l),bottom:Math.floor(o-c)}}(e,h,u,a,t,n),f={left:Math.min(d.left-s.left,0),top:Math.min(d.top-s.top,0),right:Math.min(d.right-s.right,0),bottom:Math.min(d.bottom-s.bottom,0)};return{x:h-f.left+f.right,y:u-f.top+f.bottom,zoom:a}},nP=()=>"undefined"!=typeof navigator&&navigator?.userAgent?.indexOf("Mac")>=0;function nI(e){return null!=e&&"parent"!==e}function n$(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function nN(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function nL(e,t={width:0,height:0},n,i,r){let o={...e},s=i.get(n);if(s){let e=s.origin||r;o.x+=s.internals.positionAbsolute.x-(t.width??0)*e[0],o.y+=s.internals.positionAbsolute.y-(t.height??0)*e[1]}return o}function nD(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function nH(){let e,t;return{promise:new Promise((n,i)=>{e=n,t=i}),resolve:e,reject:t}}function nR(e){return{...t2,...e||{}}}function nB(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:i,containerBounds:r}){let{x:o,y:s}=nJ(e),a=nE({x:o-(r?.left??0),y:s-(r?.top??0)},i),{x:l,y:c}=n?nT(a,t):a;return{xSnapped:l,ySnapped:c,...a}}let nV=e=>({width:e.offsetWidth,height:e.offsetHeight}),nF=e=>e?.getRootNode?.()||window?.document,nU=["INPUT","SELECT","TEXTAREA"];function nW(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType===1&&(nU.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey"))}let nq=e=>"clientX"in e,nJ=(e,t)=>{let n=nq(e),i=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:i-(t?.left??0),y:r-(t?.top??0)}},nZ=(e,t,n,i,r)=>{let o=t.querySelectorAll(`.${e}`);return o&&o.length?Array.from(o).map(t=>{let o=t.getBoundingClientRect();return{id:t.getAttribute("data-handleid"),type:e,nodeId:r,position:t.getAttribute("data-handlepos"),x:(o.left-n.left)/i,y:(o.top-n.top)/i,...nV(t)}}):null};function nY({sourceX:e,sourceY:t,targetX:n,targetY:i,sourceControlX:r,sourceControlY:o,targetControlX:s,targetControlY:a}){let l=.125*e+.375*r+.375*s+.125*n,c=.125*t+.375*o+.375*a+.125*i;return[l,c,Math.abs(l-e),Math.abs(c-t)]}function nQ(e,t){return e>=0?.5*e:25*t*Math.sqrt(-e)}function nX({pos:e,x1:t,y1:n,x2:i,y2:r,c:o}){switch(e){case g.Left:return[t-nQ(t-i,o),n];case g.Right:return[t+nQ(i-t,o),n];case g.Top:return[t,n-nQ(n-r,o)];case g.Bottom:return[t,n+nQ(r-n,o)]}}function nG({sourceX:e,sourceY:t,sourcePosition:n=g.Bottom,targetX:i,targetY:r,targetPosition:o=g.Top,curvature:s=.25}){let[a,l]=nX({pos:n,x1:e,y1:t,x2:i,y2:r,c:s}),[c,h]=nX({pos:o,x1:i,y1:r,x2:e,y2:t,c:s}),[u,d,f,p]=nY({sourceX:e,sourceY:t,targetX:i,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:h});return[`M${e},${t} C${a},${l} ${c},${h} ${i},${r}`,u,d,f,p]}function nK({sourceX:e,sourceY:t,targetX:n,targetY:i}){let r=Math.abs(n-e)/2,o=Math.abs(i-t)/2;return[n<e?n+r:n-r,i<t?i+o:i-o,r,o]}function n0({sourceNode:e,targetNode:t,selected:n=!1,zIndex:i=0,elevateOnSelect:r=!1,zIndexMode:o="basic"}){if("manual"===o)return i;let s=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return(r&&n?i+1e3:i)+s}function n1({sourceNode:e,targetNode:t,width:n,height:i,transform:r}){let o=nv(nw(e),nw(t));return o.x===o.x2&&(o.x2+=1),o.y===o.y2&&(o.y2+=1),nz({x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:i/r[2]},ny(o))>0}let n3=({source:e,sourceHandle:t,target:n,targetHandle:i})=>`xy-edge__${e}${t||""}-${n}${i||""}`,n8=(e,t)=>t.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),n4=(e,t,n={})=>{let i;if(!e.source||!e.target)return n.onError?.("006",t8.error006()),t;let r=n.getEdgeId||n3;return n8(i=ne(e)?{...e}:{...e,id:r(e)},t)?t:(null===i.sourceHandle&&delete i.sourceHandle,null===i.targetHandle&&delete i.targetHandle,t.concat(i))};function n5({sourceX:e,sourceY:t,targetX:n,targetY:i}){let[r,o,s,a]=nK({sourceX:e,sourceY:t,targetX:n,targetY:i});return[`M ${e},${t}L ${n},${i}`,r,o,s,a]}let n2={[g.Left]:{x:-1,y:0},[g.Right]:{x:1,y:0},[g.Top]:{x:0,y:-1},[g.Bottom]:{x:0,y:1}},n7=({source:e,sourcePosition:t=g.Bottom,target:n})=>t===g.Left||t===g.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},n6=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2));function n9({sourceX:e,sourceY:t,sourcePosition:n=g.Bottom,targetX:i,targetY:r,targetPosition:o=g.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:h=.5}){let[u,d,f,p,m]=function({source:e,sourcePosition:t=g.Bottom,target:n,targetPosition:i=g.Top,center:r,offset:o,stepPosition:s}){let a,l;let c=n2[t],h=n2[i],u={x:e.x+c.x*o,y:e.y+c.y*o},d={x:n.x+h.x*o,y:n.y+h.y*o},f=n7({source:u,sourcePosition:t,target:d}),p=0!==f.x?"x":"y",m=f[p],v=[],b={x:0,y:0},y={x:0,y:0},[,,x,w]=nK({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(c[p]*h[p]==-1){"x"===p?(a=r.x??u.x+(d.x-u.x)*s,l=r.y??(u.y+d.y)/2):(a=r.x??(u.x+d.x)/2,l=r.y??u.y+(d.y-u.y)*s);let e=[{x:a,y:u.y},{x:a,y:d.y}],t=[{x:u.x,y:l},{x:d.x,y:l}];v=c[p]===m?"x"===p?e:t:"x"===p?t:e}else{let r=[{x:u.x,y:d.y}],s=[{x:d.x,y:u.y}];if(v="x"===p?c.x===m?s:r:c.y===m?r:s,t===i){let t=Math.abs(e[p]-n[p]);if(t<=o){let i=Math.min(o-1,o-t);c[p]===m?b[p]=(u[p]>e[p]?-1:1)*i:y[p]=(d[p]>n[p]?-1:1)*i}}if(t!==i){let e="x"===p?"y":"x",t=c[p]===h[e],n=u[e]>d[e],i=u[e]<d[e];(1===c[p]&&(!t&&n||t&&i)||1!==c[p]&&(!t&&i||t&&n))&&(v="x"===p?r:s)}let f={x:u.x+b.x,y:u.y+b.y},g={x:d.x+y.x,y:d.y+y.y};Math.max(Math.abs(f.x-v[0].x),Math.abs(g.x-v[0].x))>=Math.max(Math.abs(f.y-v[0].y),Math.abs(g.y-v[0].y))?(a=(f.x+g.x)/2,l=v[0].y):(a=v[0].x,l=(f.y+g.y)/2)}let k={x:u.x+b.x,y:u.y+b.y},_={x:d.x+y.x,y:d.y+y.y};return[[e,...k.x!==v[0].x||k.y!==v[0].y?[k]:[],...v,..._.x!==v[v.length-1].x||_.y!==v[v.length-1].y?[_]:[],n],a,l,x,w]}({source:{x:e,y:t},sourcePosition:n,target:{x:i,y:r},targetPosition:o,center:{x:a,y:l},offset:c,stepPosition:h}),v=`M${u[0].x} ${u[0].y}`;for(let e=1;e<u.length-1;e++)v+=function(e,t,n,i){let r=Math.min(n6(e,t)/2,n6(t,n)/2,i),{x:o,y:s}=t;if(e.x===o&&o===n.x||e.y===s&&s===n.y)return`L${o} ${s}`;if(e.y===s){let t=e.x<n.x?-1:1,i=e.y<n.y?1:-1;return`L ${o+r*t},${s}Q ${o},${s} ${o},${s+r*i}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${o},${s+r*l}Q ${o},${s} ${o+r*a},${s}`}(u[e-1],u[e],u[e+1],s);return[v+=`L${u[u.length-1].x} ${u[u.length-1].y}`,d,f,p,m]}function ie(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function it(e){let{sourceNode:t,targetNode:n}=e;if(!ie(t)||!ie(n))return null;let i=t.internals.handleBounds||ii(t.handles),r=n.internals.handleBounds||ii(n.handles),o=io(i?.source??[],e.sourceHandle),s=io(e.connectionMode===u.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!o||!s)return e.onError?.("008",t8.error008(o?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=o?.position||g.Bottom,l=s?.position||g.Top,c=ir(t,o,a),h=ir(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:h.x,targetY:h.y,sourcePosition:a,targetPosition:l}}function ii(e){if(!e)return null;let t=[],n=[];for(let i of e)i.width=i.width??1,i.height=i.height??1,"source"===i.type?t.push(i):"target"===i.type&&n.push(i);return{source:t,target:n}}function ir(e,t,n=g.Left,i=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,o=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??n$(e);if(i)return{x:r+s/2,y:o+a/2};switch(t?.position??n){case g.Top:return{x:r+s/2,y:o};case g.Right:return{x:r+s,y:o+a/2};case g.Bottom:return{x:r+s/2,y:o+a};case g.Left:return{x:r,y:o+a/2}}}function io(e,t){return e&&(t?e.find(e=>e.id===t):e[0])||null}function is(e,t){if(!e)return"";if("string"==typeof e)return e;let n=t?`${t}__`:"";return`${n}${Object.keys(e).sort().map(t=>`${t}=${e[t]}`).join("&")}`}function ia(e,{id:t,defaultColor:n,defaultMarkerStart:i,defaultMarkerEnd:r}){let o=new Set;return e.reduce((e,s)=>([s.markerStart||i,s.markerEnd||r].forEach(i=>{if(i&&"object"==typeof i){let r=is(i,t);o.has(r)||(e.push({id:r,color:i.color||n,...i}),o.add(r))}}),e),[]).sort((e,t)=>e.id.localeCompare(t.id))}let il={nodeOrigin:[0,0],nodeExtent:t4,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},ic={...il,checkEquality:!0};function ih(e,t){let n={...e};for(let e in t)void 0!==t[e]&&(n[e]=t[e]);return n}function iu(e,t,n){let i=ih(il,n);for(let n of e.values())if(n.parentId)im(n,e,t,i);else{let e=nf(nr(n,i.nodeOrigin),nI(n.extent)?n.extent:i.nodeExtent,n$(n));n.internals.positionAbsolute=e}}function id(e){return"manual"===e}function ip(e,t,n,i={}){let r=ih(ic,i),o={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!id(r.zIndexMode)?1e3:0,l=e.length>0,c=!1;for(let h of(t.clear(),n.clear(),e)){let e=s.get(h.id);if(r.checkEquality&&h===e?.internals.userNode)t.set(h.id,e);else{let n=nf(nr(h,r.nodeOrigin),nI(h.extent)?h.extent:r.nodeExtent,n$(h));e={...r.defaults,...h,measured:{width:h.measured?.width,height:h.measured?.height},internals:{positionAbsolute:n,handleBounds:function(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],i=[];for(let t of e.handles){let r={id:t.id,width:t.width??1,height:t.height??1,nodeId:e.id,x:t.x,y:t.y,position:t.position,type:t.type};"source"===t.type?n.push(r):"target"===t.type&&i.push(r)}return{source:n,target:i}}(h,e),z:ig(h,a,r.zIndexMode),userNode:h}},t.set(h.id,e)}void 0!==e.measured&&void 0!==e.measured.width&&void 0!==e.measured.height||e.hidden||(l=!1),h.parentId&&im(e,t,n,i,o),c||=h.selected??!1}return{nodesInitialized:l,hasSelectedNodes:c}}function im(e,t,n,i,r){let{elevateNodesOnSelect:o,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=ih(il,i),c=e.parentId,h=t.get(c);if(!h){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}!function(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}(e,n),r&&!h.parentId&&void 0===h.internals.rootParentIndex&&"auto"===l&&(h.internals.rootParentIndex=++r.i,h.internals.z=h.internals.z+10*r.i),r&&void 0!==h.internals.rootParentIndex&&(r.i=h.internals.rootParentIndex);let{x:u,y:d,z:f}=function(e,t,n,i,r,o){let{x:s,y:a}=t.internals.positionAbsolute,l=n$(e),c=nr(e,n),h=nI(e.extent)?nf(c,e.extent,l):c,u=nf({x:s+h.x,y:a+h.y},i,l);"parent"===e.extent&&(u=np(u,l,t));let d=ig(e,r,o),f=t.internals.z??0;return{x:u.x,y:u.y,z:f>=d?f+1:d}}(e,h,s,a,o&&!id(l)?1e3:0,l),{positionAbsolute:p}=e.internals,m=u!==p.x||d!==p.y;(m||f!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:m?{x:u,y:d}:p,z:f}})}function ig(e,t,n){let i=nS(e.zIndex)?e.zIndex:0;return id(n)?i:i+(e.selected?t:0)}function iv(e,t,n,i=[0,0]){let r=[],o=new Map;for(let n of e){let e=t.get(n.parentId);if(!e)continue;let i=nk(o.get(n.parentId)?.expandedRect??nx(e),n.rect);o.set(n.parentId,{expandedRect:i,parent:e})}return o.size>0&&o.forEach(({expandedRect:t,parent:o},s)=>{let a=o.internals.positionAbsolute,l=n$(o),c=o.origin??i,h=t.x<a.x?Math.round(Math.abs(a.x-t.x)):0,u=t.y<a.y?Math.round(Math.abs(a.y-t.y)):0,d=Math.max(l.width,Math.round(t.width)),f=Math.max(l.height,Math.round(t.height)),p=(d-l.width)*c[0],m=(f-l.height)*c[1];(h>0||u>0||p||m)&&(r.push({id:s,type:"position",position:{x:o.position.x-h+p,y:o.position.y-u+m}}),n.get(s)?.forEach(t=>{e.some(e=>e.id===t.id)||r.push({id:t.id,type:"position",position:{x:t.position.x+h,y:t.position.y+u}})})),(l.width<t.width||l.height<t.height||h||u)&&r.push({id:s,type:"dimensions",setAttributes:!0,dimensions:{width:d+(h?c[0]*h-p:0),height:f+(u?c[1]*u-m:0)}})}),r}function ib(e,t,n,i,r,o,s){let a=i?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],h=window.getComputedStyle(a),{m22:u}=new window.DOMMatrixReadOnly(h.transform),d=[];for(let i of e.values()){let e=t.get(i.id);if(!e)continue;if(e.hidden){t.set(e.id,{...e,internals:{...e.internals,handleBounds:void 0}}),l=!0;continue}let a=nV(i.nodeElement),h=e.measured.width!==a.width||e.measured.height!==a.height;if(a.width&&a.height&&(h||!e.internals.handleBounds||i.force)){let f=i.nodeElement.getBoundingClientRect(),p=nI(e.extent)?e.extent:o,{positionAbsolute:m}=e.internals;if(e.parentId&&"parent"===e.extent){let n=t.get(e.parentId);n&&(m=np(m,a,n))}else p&&(m=nf(m,p,a));let g={...e,measured:a,internals:{...e.internals,positionAbsolute:m,handleBounds:{source:nZ("source",i.nodeElement,f,u,e.id),target:nZ("target",i.nodeElement,f,u,e.id)}}};t.set(e.id,g),e.parentId&&im(g,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,h&&(c.push({id:e.id,type:"dimensions",dimensions:a}),e.expandParent&&e.parentId&&d.push({id:e.id,parentId:e.parentId,rect:nx(g,r)}))}}if(d.length>0){let e=iv(d,t,n,r);c.push(...e)}return{changes:c,updatedInternals:l}}async function iy({delta:e,panZoom:t,transform:n,translateExtent:i,width:r,height:o}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,o]],i);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function ix(e,t,n,i,r,o){let s=r,a=i.get(s)||new Map;i.set(s,a.set(n,t)),s=`${r}-${e}`;let l=i.get(s)||new Map;if(i.set(s,l.set(n,t)),o){s=`${r}-${e}-${o}`;let a=i.get(s)||new Map;i.set(s,a.set(n,t))}}function iw(e,t,n){for(let i of(e.clear(),t.clear(),n)){let{source:n,target:r,sourceHandle:o=null,targetHandle:s=null}=i,a={edgeId:i.id,source:n,target:r,sourceHandle:o,targetHandle:s},l=`${n}-${o}--${r}-${s}`;ix("source",a,`${r}-${s}--${n}-${o}`,e,n,o),ix("target",a,l,e,r,s),t.set(i.id,i)}}function ik(e,t,n){let i=e;do{if(i?.matches?.(t))return!0;if(i===n)break;i=i?.parentElement}while(i);return!1}function i_({nodeId:e,dragItems:t,nodeLookup:n,dragging:i=!0}){let r=[];for(let[e,o]of t){let t=n.get(e)?.internals.userNode;t&&r.push({...t,position:o.position,dragging:i})}if(!e)return[r[0],r];let o=n.get(e)?.internals.userNode;return[o?{...o,position:t.get(e)?.position||o.position,dragging:i}:r[0],r]}function iz({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:i,onDragStop:r}){let o={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},h=null,u=!1,d=null,f=!1,p=!1,m=null;return{update:function({noDragClassName:g,handleSelector:v,domNode:b,isSelectable:y,nodeId:x,nodeClickDistance:w=0}){function k({x:e,y:n}){let{nodeLookup:r,nodeExtent:s,snapGrid:l,snapToGrid:c,nodeOrigin:h,onNodeDrag:u,onSelectionDrag:d,onError:f,updateNodePositions:g}=t();o={x:e,y:n};let v=!1,b=a.size>1,y=b&&s?nb(ns(a)):null,w=b&&c?function({dragItems:e,snapGrid:t,x:n,y:i}){let r=e.values().next().value;if(!r)return null;let o={x:n-r.distance.x,y:i-r.distance.y},s=nT(o,t);return{x:s.x-o.x,y:s.y-o.y}}({dragItems:a,snapGrid:l,x:e,y:n}):null;for(let[t,i]of a){if(!r.has(t))continue;let o={x:e-i.distance.x,y:n-i.distance.y};c&&(o=w?{x:Math.round(o.x+w.x),y:Math.round(o.y+w.y)}:nT(o,l));let a=null;if(b&&s&&!i.extent&&y){let{positionAbsolute:e}=i.internals,t=e.x-y.x+s[0][0],n=e.x+i.measured.width-y.x2+s[1][0];a=[[t,e.y-y.y+s[0][1]],[n,e.y+i.measured.height-y.y2+s[1][1]]]}let{position:u,positionAbsolute:d}=nh({nodeId:t,nextPosition:o,nodeLookup:r,nodeExtent:a||s,nodeOrigin:h,onError:f});v=v||i.position.x!==u.x||i.position.y!==u.y,i.position=u,i.internals.positionAbsolute=d}if(p=p||v,v&&(g(a,!0),m&&(i||u||!x&&d))){let[e,t]=i_({nodeId:x,dragItems:a,nodeLookup:r});i?.(m,a,e,t),u?.(m,e,t),x||d?.(m,t)}}async function _(){if(!h)return;let{transform:e,panBy:n,autoPanSpeed:i,autoPanOnNodeDrag:r}=t();if(!r){l=!1,cancelAnimationFrame(s);return}let[a,u]=ng(c,h,i);(0!==a||0!==u)&&(o.x=(o.x??0)-a/e[2],o.y=(o.y??0)-u/e[2],await n({x:a,y:u})&&k(o)),s=requestAnimationFrame(_)}function z(i){let{nodeLookup:r,multiSelectionActive:s,nodesDraggable:l,transform:c,snapGrid:d,snapToGrid:f,selectNodesOnDrag:p,onNodeDragStart:m,onSelectionDragStart:g,unselectNodesAndEdges:v}=t();u=!0,p&&y||s||!x||r.get(x)?.selected||v(),y&&p&&x&&e?.(x);let b=nB(i.sourceEvent,{transform:c,snapGrid:d,snapToGrid:f,containerBounds:h});if(o=b,(a=function(e,t,n,i){let r=new Map;for(let[o,s]of e)if((s.selected||s.id===i)&&(!s.parentId||!function e(t,n){if(!t.parentId)return!1;let i=n.get(t.parentId);return!!i&&(!!i.selected||e(i,n))}(s,e))&&(s.draggable||t&&void 0===s.draggable)){let t=e.get(o);t&&r.set(o,{id:o,position:t.position||{x:0,y:0},distance:{x:n.x-t.internals.positionAbsolute.x,y:n.y-t.internals.positionAbsolute.y},extent:t.extent,parentId:t.parentId,origin:t.origin,expandParent:t.expandParent,internals:{positionAbsolute:t.internals.positionAbsolute||{x:0,y:0}},measured:{width:t.measured.width??0,height:t.measured.height??0}})}return r}(r,l,b,x)).size>0&&(n||m||!x&&g)){let[e,t]=i_({nodeId:x,dragItems:a,nodeLookup:r});n?.(i.sourceEvent,a,e,t),m?.(i.sourceEvent,e,t),x||g?.(i.sourceEvent,t)}}d=ec(b);let M=e_().clickDistance(w).on("start",e=>{let{domNode:n,nodeDragThreshold:i,transform:r,snapGrid:s,snapToGrid:a}=t();h=n?.getBoundingClientRect()||null,f=!1,p=!1,m=e.sourceEvent,0===i&&z(e),o=nB(e.sourceEvent,{transform:r,snapGrid:s,snapToGrid:a,containerBounds:h}),c=nJ(e.sourceEvent,h)}).on("drag",e=>{let{autoPanOnNodeDrag:n,transform:i,snapGrid:r,snapToGrid:s,nodeDragThreshold:d,nodeLookup:p}=t(),g=nB(e.sourceEvent,{transform:i,snapGrid:r,snapToGrid:s,containerBounds:h});if(m=e.sourceEvent,("touchmove"===e.sourceEvent.type&&e.sourceEvent.touches.length>1||x&&!p.has(x))&&(f=!0),!f){if(!l&&n&&u&&(l=!0,_()),!u){let t=nJ(e.sourceEvent,h),n=t.x-c.x,i=t.y-c.y;Math.sqrt(n*n+i*i)>d&&z(e)}(o.x!==g.xSnapped||o.y!==g.ySnapped)&&a&&u&&(c=nJ(e.sourceEvent,h),k(g))}}).on("end",e=>{if(!u||f){f&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,u=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:n,updateNodePositions:i,onNodeDragStop:o,onSelectionDragStop:s}=t();if(p&&(i(a,!1),p=!1),r||o||!x&&s){let[t,i]=i_({nodeId:x,dragItems:a,nodeLookup:n,dragging:!1});r?.(e.sourceEvent,a,t,i),o?.(e.sourceEvent,t,i),x||s?.(e.sourceEvent,i)}}}).filter(e=>{let t=e.target;return!e.button&&(!g||!ik(t,`.${g}`,b))&&(!v||ik(t,v,b))});d.call(M)},destroy:function(){d?.on(".drag",null)}}}function iM(e,t,n,i,r,o=!1){let s=i.get(e);if(!s)return null;let a="strict"===r?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(e=>e.id===n):a?.[0])??null;return l&&o?{...l,...ir(s,l,l.position,!0)}:l}function iS(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}let iC=()=>!0;function iT(e,{handle:t,connectionMode:n,fromNodeId:i,fromHandleId:r,fromType:o,doc:s,lib:a,flowId:l,isValidConnection:c=iC,nodeLookup:h}){let d="target"===o,f=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:m}=nJ(e),g=s.elementFromPoint(p,m),v=g?.classList.contains(`${a}-flow__handle`)?g:f,b={handleDomNode:v,isValid:!1,connection:null,toHandle:null};if(v){let e=iS(void 0,v),t=v.getAttribute("data-nodeid"),o=v.getAttribute("data-handleid"),s=v.classList.contains("connectable"),a=v.classList.contains("connectableend");if(!t||!e)return b;let l={source:d?t:i,sourceHandle:d?o:r,target:d?i:t,targetHandle:d?r:o};b.connection=l;let f=s&&a&&(n===u.Strict?d&&"source"===e||!d&&"target"===e:t!==i||o!==r);b.isValid=f&&c(l),b.toHandle=iM(t,e,o,h,n,!0)}return b}let iE={onPointerDown:function(e,{connectionMode:t,connectionRadius:n,handleId:i,nodeId:r,edgeUpdaterType:o,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:h,flowId:u,panBy:d,cancelConnection:f,onConnectStart:p,onConnect:m,onConnectEnd:v,isValidConnection:b=iC,onReconnectEnd:y,updateConnection:x,getTransform:w,getFromHandle:k,autoPanSpeed:_,dragThreshold:z=1,handleDomNode:M}){let S;let C=nF(e.target),T=0,{x:E,y:A}=nJ(e),O=iS(o,M),j=a?.getBoundingClientRect(),P=!1;if(!j||!O)return;let I=iM(r,O,i,l,t);if(!I)return;let $=nJ(e,j),N=!1,L=null,D=!1,H=null,R={...I,nodeId:r,type:O,position:I.position},B=l.get(r),V={inProgress:!0,isValid:null,from:ir(B,R,g.Left,!0),fromHandle:R,fromPosition:R.position,fromNode:B,to:$,toHandle:null,toPosition:t6[R.position],toNode:null,pointer:$};function F(){P=!0,x(V),p?.(e,{nodeId:r,handleId:i,handleType:O})}function U(e){var o,a;let f;if(!P){let{x:t,y:n}=nJ(e),i=t-E,r=n-A;if(!(i*i+r*r>z*z))return;F()}if(!k()||!R){W(e);return}let p=w();S=function(e,t,n,i){let r=[],o=1/0;for(let s of function(e,t,n){let i=[],r={x:e.x-n,y:e.y-n,width:2*n,height:2*n};for(let e of t.values())nz(r,nx(e))>0&&i.push(e);return i}(e,n,t+250))for(let n of[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]]){if(i.nodeId===n.nodeId&&i.type===n.type&&i.id===n.id)continue;let{x:a,y:l}=ir(s,n,n.position,!0),c=Math.sqrt(Math.pow(a-e.x,2)+Math.pow(l-e.y,2));c>t||(c<o?(r=[{...n,x:a,y:l}],o=c):c===o&&r.push({...n,x:a,y:l}))}if(!r.length)return null;if(r.length>1){let e="source"===i.type?"target":"source";return r.find(t=>t.type===e)??r[0]}return r[0]}(nE($=nJ(e,j),p,!1,[1,1]),n,l,R),N||(function e(){if(!h||!j)return;let[t,n]=ng($,j,_);d({x:t,y:n}),T=requestAnimationFrame(e)}(),N=!0);let m=iT(e,{handle:S,connectionMode:t,fromNodeId:r,fromHandleId:i,fromType:s?"target":"source",isValidConnection:b,doc:C,lib:c,flowId:u,nodeLookup:l});H=m.handleDomNode,L=m.connection,o=!!S,a=m.isValid,f=null,a?f=!0:o&&!a&&(f=!1),D=f;let v=l.get(r),y=v?ir(v,R,g.Left,!0):V.from,M={...V,from:y,isValid:D,to:m.toHandle&&D?nA({x:m.toHandle.x,y:m.toHandle.y},p):$,toHandle:m.toHandle,toPosition:D&&m.toHandle?m.toHandle.position:t6[R.position],toNode:m.toHandle?l.get(m.toHandle.nodeId):null,pointer:$};x(M),V=M}function W(e){if(!("touches"in e)||!(e.touches.length>0)){if(P){(S||H)&&L&&D&&m?.(L);let{inProgress:t,...n}=V,i={...n,toPosition:V.toHandle?V.toPosition:null};v?.(e,i),o&&y?.(e,i)}f(),cancelAnimationFrame(T),N=!1,D=!1,L=null,H=null,C.removeEventListener("mousemove",U),C.removeEventListener("mouseup",W),C.removeEventListener("touchmove",U),C.removeEventListener("touchend",W)}}0===z&&F(),C.addEventListener("mousemove",U),C.addEventListener("mouseup",W),C.addEventListener("touchmove",U),C.addEventListener("touchend",W)},isValid:iT};function iA({domNode:e,panZoom:t,getTransform:n,getViewScale:i}){let r=ec(e);return{update:function({translateExtent:e,width:o,height:s,zoomStep:a=1,pannable:l=!0,zoomable:c=!0,inversePan:h=!1}){let u=[0,0],d=t1().on("start",e=>{("mousedown"===e.sourceEvent.type||"touchstart"===e.sourceEvent.type)&&(u=[e.sourceEvent.clientX??e.sourceEvent.touches[0].clientX,e.sourceEvent.clientY??e.sourceEvent.touches[0].clientY])}).on("zoom",l?r=>{let a=n();if("mousemove"!==r.sourceEvent.type&&"touchmove"!==r.sourceEvent.type||!t)return;let l=[r.sourceEvent.clientX??r.sourceEvent.touches[0].clientX,r.sourceEvent.clientY??r.sourceEvent.touches[0].clientY],c=[l[0]-u[0],l[1]-u[1]];u=l;let d=i()*Math.max(a[2],Math.log(a[2]))*(h?-1:1),f={x:a[0]-c[0]*d,y:a[1]-c[1]*d};t.setViewportConstrained({x:f.x,y:f.y,zoom:a[2]},[[0,0],[o,s]],e)}:null).on("zoom.wheel",c?e=>{if("wheel"!==e.sourceEvent.type||!t)return;let i=n(),r=e.sourceEvent.ctrlKey&&nP()?10:1,o=-e.sourceEvent.deltaY*(1===e.sourceEvent.deltaMode?.05:e.sourceEvent.deltaMode?1:.002)*a,s=i[2]*Math.pow(2,o*r);t.scaleTo(s)}:null);r.call(d,{})},destroy:function(){r.on("zoom",null)},pointer:eh}}let iO=e=>({x:e.x,y:e.y,zoom:e.k}),ij=({x:e,y:t,zoom:n})=>tW.translate(e,t).scale(n),iP=(e,t)=>e.target.closest(`.${t}`),iI=(e,t)=>2===t&&Array.isArray(e)&&e.includes(2),i$=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,iN=(e,t=0,n=i$,i=()=>{})=>{let r="number"==typeof t&&t>0;return r||i(),r?e.transition().duration(t).ease(n).on("end",i):e},iL=e=>{let t=e.ctrlKey&&nP()?10:1;return-e.deltaY*(1===e.deltaMode?.05:e.deltaMode?1:.002)*t};function iD({domNode:e,minZoom:t,maxZoom:n,translateExtent:i,viewport:r,onPanZoom:o,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},h=e.getBoundingClientRect(),u=[[0,0],[h.width,h.height]],f="undefined"!=typeof ResizeObserver?new ResizeObserver(e=>{let t=e[0];t&&(u=[[0,0],[t.contentRect.width,t.contentRect.height]])}):null;f?.observe(e);let p=t1().extent(()=>u).scaleExtent([t,n]).translateExtent(i),m=ec(e).call(p);x({x:r.x,y:r.y,zoom:nd(r.zoom,t,n)},[[0,0],[h.width,h.height]],i);let g=m.on("wheel.zoom"),v=m.on("dblclick.zoom");async function b(e,t){return!!m&&new Promise(n=>{p?.interpolate(t?.interpolate==="linear"?t3:eC).transform(iN(m,t?.duration,t?.ease,()=>n(!0)),e)})}function y(){p.on("zoom",null)}async function x(e,t,n){let i=ij(e),r=p?.constrain()(i,t,n);return r&&await b(r),r}return p.wheelDelta(iL),{update:function({noWheelClassName:e,noPanClassName:t,onPaneContextMenu:n,userSelectionActive:i,panOnScroll:r,panOnDrag:h,panOnScrollMode:u,panOnScrollSpeed:f,preventScrolling:b,zoomOnPinch:x,zoomOnScroll:w,zoomOnDoubleClick:k,zoomActivationKeyPressed:_,lib:z,onTransformChange:M,connectionInProgress:S,paneClickDistance:C,selectionOnDrag:T}){i&&!c.isZoomingOrPanning&&y();let E=r&&!_&&!i;p.clickDistance(T?1/0:!nS(C)||C<0?0:C);let A=E?function({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:i,panOnScrollMode:r,panOnScrollSpeed:o,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return h=>{if(iP(h,t))return h.ctrlKey&&h.preventDefault(),!1;h.preventDefault(),h.stopImmediatePropagation();let u=n.property("__zoom").k||1;if(h.ctrlKey&&s){let e=eh(h),t=iL(h);i.scaleTo(n,u*Math.pow(2,t),e,h);return}let f=1===h.deltaMode?20:1,p=r===d.Vertical?0:h.deltaX*f,m=r===d.Horizontal?0:h.deltaY*f;!nP()&&h.shiftKey&&r!==d.Vertical&&(p=h.deltaY*f,m=0),i.translateBy(n,-(p/u)*o,-(m/u)*o,{internal:!0});let g=iO(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(h,g):(e.isPanScrolling=!0,a?.(h,g)),e.panScrollTimeout=setTimeout(()=>{c?.(h,g),e.isPanScrolling=!1},150)}}({zoomPanValues:c,noWheelClassName:e,d3Selection:m,d3Zoom:p,panOnScrollMode:u,panOnScrollSpeed:f,zoomOnPinch:x,onPanZoomStart:s,onPanZoom:o,onPanZoomEnd:a}):function({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(i,r){let o="wheel"===i.type,s=!t&&o&&!i.ctrlKey,a=iP(i,e);if(i.ctrlKey&&o&&a&&i.preventDefault(),s||a)return null;i.preventDefault(),n.call(this,i,r)}}({noWheelClassName:e,preventScrolling:b,d3ZoomHandler:g});m.on("wheel.zoom",A,{passive:!1});let O=function({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return i=>{if(i.sourceEvent?.internal)return;let r=iO(i.transform);e.mouseButton=i.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,i.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(i.sourceEvent,r)}}({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});p.on("start",O);let j=function({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:i,onPanZoom:r}){return o=>{e.usedRightMouseButton=!!(n&&iI(t,e.mouseButton??0)),o.sourceEvent?.sync||i([o.transform.x,o.transform.y,o.transform.k]),r&&!o.sourceEvent?.internal&&r?.(o.sourceEvent,iO(o.transform))}}({zoomPanValues:c,panOnDrag:h,onPaneContextMenu:!!n,onPanZoom:o,onTransformChange:M});p.on("zoom",j);let P=function({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:i,onPanZoomEnd:r,onPaneContextMenu:o}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,o&&iI(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&o(s.sourceEvent),e.usedRightMouseButton=!1,i(!1),r)){let t=iO(s.transform);e.prevViewport=t,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,t)},n?150:0)}}}({zoomPanValues:c,panOnDrag:h,panOnScroll:r,onPaneContextMenu:n,onPanZoomEnd:a,onDraggingChange:l});p.on("end",P);let I=function({zoomActivationKeyPressed:e,zoomOnScroll:t,zoomOnPinch:n,panOnDrag:i,panOnScroll:r,zoomOnDoubleClick:o,userSelectionActive:s,noWheelClassName:a,noPanClassName:l,lib:c,connectionInProgress:h}){return u=>{let d=e||t,f=n&&u.ctrlKey,p="wheel"===u.type;if(1===u.button&&"mousedown"===u.type&&(iP(u,`${c}-flow__node`)||iP(u,`${c}-flow__edge`)))return!0;if(!i&&!d&&!r&&!o&&!n||s||h&&!p||iP(u,a)&&p||iP(u,l)&&(!p||r&&p&&!e)||!n&&u.ctrlKey&&p)return!1;if(!n&&"touchstart"===u.type&&u.touches?.length>1)return u.preventDefault(),!1;if(!d&&!r&&!f&&p||!i&&("mousedown"===u.type||"touchstart"===u.type)||Array.isArray(i)&&!i.includes(u.button)&&"mousedown"===u.type)return!1;let m=Array.isArray(i)&&i.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||p)&&m}}({zoomActivationKeyPressed:_,panOnDrag:h,zoomOnScroll:w,panOnScroll:r,zoomOnDoubleClick:k,zoomOnPinch:x,userSelectionActive:i,noPanClassName:t,noWheelClassName:e,lib:z,connectionInProgress:S});p.filter(I),k?m.on("dblclick.zoom",v):m.on("dblclick.zoom",null)},destroy:y,setViewport:async function(e,t){let n=ij(e);return await b(n,t),n},setViewportConstrained:x,getViewport:function(){let e=m?tq(m.node()):{x:0,y:0,k:1};return{x:e.x,y:e.y,zoom:e.k}},scaleTo:async function(e,t){return!!m&&new Promise(n=>{p?.interpolate(t?.interpolate==="linear"?t3:eC).scaleTo(iN(m,t?.duration,t?.ease,()=>n(!0)),e)})},scaleBy:async function(e,t){return!!m&&new Promise(n=>{p?.interpolate(t?.interpolate==="linear"?t3:eC).scaleBy(iN(m,t?.duration,t?.ease,()=>n(!0)),e)})},setScaleExtent:function(e){p?.scaleExtent(e)},setTranslateExtent:function(e){p?.translateExtent(e)},syncViewport:function(e){if(m){let t=ij(e),n=m.property("__zoom");(n.k!==e.zoom||n.x!==e.x||n.y!==e.y)&&p?.transform(m,t,null,{sync:!0})}},setClickDistance:function(e){let t=!nS(e)||e<0?0:e;p?.clickDistance(t)}}}function iH(e){let t=e.includes("right")||e.includes("left");return{isHorizontal:t,isVertical:e.includes("bottom")||e.includes("top"),affectsX:e.includes("left"),affectsY:e.includes("top")}}function iR(e,t){return Math.max(0,t-e)}function iB(e,t){return Math.max(0,e-t)}function iV(e,t,n){return Math.max(0,t-e,e-n)}(c=v||(v={})).Line="line",c.Handle="handle";let iF={width:0,height:0,x:0,y:0},iU={...iF,pointerX:0,pointerY:0,aspectRatio:1};function iW({domNode:e,nodeId:t,getStoreItems:n,onChange:i,onEnd:r}){let o=ec(e),s={controlDirection:iH("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};return{update:function({controlPosition:e,boundaries:a,keepAspectRatio:l,resizeDirection:c,onResizeStart:h,onResize:u,onResizeEnd:d,shouldResize:f}){let p,m,g,v,b={...iF},y={...iU};s={boundaries:a,resizeDirection:c,keepAspectRatio:l,controlDirection:iH(e)};let x=null,w=[],k=!1,_=e_().on("start",e=>{let{nodeLookup:i,transform:r,snapGrid:o,snapToGrid:s,nodeOrigin:a,paneDomNode:l}=n();if(!(p=i.get(t)))return;x=l?.getBoundingClientRect()??null;let{xSnapped:c,ySnapped:u}=nB(e.sourceEvent,{transform:r,snapGrid:o,snapToGrid:s,containerBounds:x});for(let[e,n]of(y={...b={width:p.measured.width??0,height:p.measured.height??0,x:p.position.x??0,y:p.position.y??0},pointerX:c,pointerY:u,aspectRatio:b.width/b.height},m=void 0,g=nI(p.extent)?p.extent:void 0,p.parentId&&("parent"===p.extent||p.expandParent)&&(m=i.get(p.parentId)),m&&"parent"===p.extent&&(g=[[0,0],[m.measured.width,m.measured.height]]),w=[],v=void 0,i))if(n.parentId===t&&(w.push({id:e,position:{...n.position},extent:n.extent}),"parent"===n.extent||n.expandParent)){let e=function(e,t,n){let i=t.position.x+e.position.x,r=t.position.y+e.position.y,o=e.measured.width??0,s=e.measured.height??0,a=n[0]*o,l=n[1]*s;return[[i-a,r-l],[i+o-a,r+s-l]]}(n,p,n.origin??a);v=v?[[Math.min(e[0][0],v[0][0]),Math.min(e[0][1],v[0][1])],[Math.max(e[1][0],v[1][0]),Math.max(e[1][1],v[1][1])]]:e}h?.(e,{...b})}).on("drag",e=>{let{transform:t,snapGrid:r,snapToGrid:o,nodeOrigin:a}=n(),l=nB(e.sourceEvent,{transform:t,snapGrid:r,snapToGrid:o,containerBounds:x}),c=[];if(!p)return;let{x:h,y:d,width:_,height:z}=b,M={},S=p.origin??a,{width:C,height:T,x:E,y:A}=function(e,t,n,i,r,o,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:h,isVertical:u}=t,d=h&&u,{xSnapped:f,ySnapped:p}=n,{minWidth:m,maxWidth:g,minHeight:v,maxHeight:b}=i,{x:y,y:x,width:w,height:k,aspectRatio:_}=e,z=Math.floor(h?f-e.pointerX:0),M=Math.floor(u?p-e.pointerY:0),S=w+(l?-z:z),C=k+(c?-M:M),T=-o[0]*w,E=-o[1]*k,A=iV(S,m,g),O=iV(C,v,b);if(s){let e=0,t=0;l&&z<0?e=iR(y+z+T,s[0][0]):!l&&z>0&&(e=iB(y+S+T,s[1][0])),c&&M<0?t=iR(x+M+E,s[0][1]):!c&&M>0&&(t=iB(x+C+E,s[1][1])),A=Math.max(A,e),O=Math.max(O,t)}if(a){let e=0,t=0;l&&z>0?e=iB(y+z,a[0][0]):!l&&z<0&&(e=iR(y+S,a[1][0])),c&&M>0?t=iB(x+M,a[0][1]):!c&&M<0&&(t=iR(x+C,a[1][1])),A=Math.max(A,e),O=Math.max(O,t)}if(r&&(h&&(A=Math.max(A,iV(S/_,v,b)*_),s&&(A=Math.max(A,(l||c)&&(!l||c||!d)?iR(x+E+(l?z:-z)/_,s[0][1])*_:iB(x+E+S/_,s[1][1])*_)),a&&(A=Math.max(A,(l||c)&&(!l||c||!d)?iB(x+(l?z:-z)/_,a[0][1])*_:iR(x+S/_,a[1][1])*_))),u&&(O=Math.max(O,iV(C*_,m,g)/_),s&&(O=Math.max(O,(l||c)&&(!c||l||!d)?iR(y+(c?M:-M)*_+T,s[0][0])/_:iB(y+C*_+T,s[1][0])/_)),a&&(O=Math.max(O,(l||c)&&(!c||l||!d)?iB(y+(c?M:-M)*_,a[0][0])/_:iR(y+C*_,a[1][0])/_)))),M+=M<0?O:-O,z+=z<0?A:-A,r){if(d){var j,P,I,$;S>C*_?M=((j=l,P=c,j?!P:P)?-z:z)/_:z=((I=l,$=c,I?!$:$)?-M:M)*_}else h?(M=z/_,c=l):(z=M*_,l=c)}let N=l?y+z:y,L=c?x+M:x;return{width:w+(l?-z:z),height:k+(c?-M:M),x:o[0]*z*(l?-1:1)+N,y:o[1]*M*(c?-1:1)+L}}(y,s.controlDirection,l,s.boundaries,s.keepAspectRatio,S,g,v),O=C!==_,j=T!==z,P=E!==h&&O,I=A!==d&&j;if(!P&&!I&&!O&&!j)return;if((P||I||1===S[0]||1===S[1])&&(M.x=P?E:b.x,M.y=I?A:b.y,b.x=M.x,b.y=M.y,w.length>0)){let e=E-h,t=A-d;for(let n of w)n.position={x:n.position.x-e+S[0]*(C-_),y:n.position.y-t+S[1]*(T-z)},c.push(n)}if((O||j)&&(M.width=O&&(!s.resizeDirection||"horizontal"===s.resizeDirection)?C:b.width,M.height=j&&(!s.resizeDirection||"vertical"===s.resizeDirection)?T:b.height,b.width=M.width,b.height=M.height),m&&p.expandParent){let e=S[0]*(M.width??0);M.x&&M.x<e&&(b.x=e,y.x=y.x-(M.x-e));let t=S[1]*(M.height??0);M.y&&M.y<t&&(b.y=t,y.y=y.y-(M.y-t))}let $=function({width:e,prevWidth:t,height:n,prevHeight:i,affectsX:r,affectsY:o}){let s=e-t,a=n-i,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=-1*l[0]),a&&o&&(l[1]=-1*l[1]),l}({width:b.width,prevWidth:_,height:b.height,prevHeight:z,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),N={...b,direction:$};!1!==f?.(e,N)&&(k=!0,u?.(e,N),i(M,c))}).on("end",e=>{k&&(d?.(e,{...b}),r?.({...b}),k=!1)});o.call(_)},destroy:function(){o.on(".drag",null)}}}},27396:function(e){"use strict";var t=Object.prototype.hasOwnProperty,n=Object.prototype.toString,i=Object.defineProperty,r=Object.getOwnPropertyDescriptor,o=function(e){return"function"==typeof Array.isArray?Array.isArray(e):"[object Array]"===n.call(e)},s=function(e){if(!e||"[object Object]"!==n.call(e))return!1;var i,r=t.call(e,"constructor"),o=e.constructor&&e.constructor.prototype&&t.call(e.constructor.prototype,"isPrototypeOf");if(e.constructor&&!r&&!o)return!1;for(i in e);return void 0===i||t.call(e,i)},a=function(e,t){i&&"__proto__"===t.name?i(e,t.name,{enumerable:!0,configurable:!0,value:t.newValue,writable:!0}):e[t.name]=t.newValue},l=function(e,n){if("__proto__"===n){if(!t.call(e,n))return;if(r)return r(e,n).value}return e[n]};e.exports=function e(){var t,n,i,r,c,h,u=arguments[0],d=1,f=arguments.length,p=!1;for("boolean"==typeof u&&(p=u,u=arguments[1]||{},d=2),(null==u||"object"!=typeof u&&"function"!=typeof u)&&(u={});d<f;++d)if(t=arguments[d],null!=t)for(n in t)i=l(u,n),u!==(r=l(t,n))&&(p&&r&&(s(r)||(c=o(r)))?(c?(c=!1,h=i&&o(i)?i:[]):h=i&&s(i)?i:{},a(u,{name:n,newValue:e(p,h,r)})):void 0!==r&&a(u,{name:n,newValue:r}));return u}},59703:function(e){"use strict";var t=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,n=/\n/g,i=/^\s*/,r=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,o=/^:\s*/,s=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,a=/^[;\s]*/,l=/^\s+|\s+$/g;function c(e){return e?e.replace(l,""):""}e.exports=function(e,l){if("string"!=typeof e)throw TypeError("First argument must be a string");if(!e)return[];l=l||{};var h=1,u=1;function d(e){var t=e.match(n);t&&(h+=t.length);var i=e.lastIndexOf("\n");u=~i?e.length-i:u+e.length}function f(){var e={line:h,column:u};return function(t){return t.position=new p(e),g(i),t}}function p(e){this.start=e,this.end={line:h,column:u},this.source=l.source}function m(t){var n=Error(l.source+":"+h+":"+u+": "+t);if(n.reason=t,n.filename=l.source,n.line=h,n.column=u,n.source=e,l.silent);else throw n}function g(t){var n=t.exec(e);if(n){var i=n[0];return d(i),e=e.slice(i.length),n}}function v(e){var t;for(e=e||[];t=b();)!1!==t&&e.push(t);return e}function b(){var t=f();if("/"==e.charAt(0)&&"*"==e.charAt(1)){for(var n=2;""!=e.charAt(n)&&("*"!=e.charAt(n)||"/"!=e.charAt(n+1));)++n;if(n+=2,""===e.charAt(n-1))return m("End of comment missing");var i=e.slice(2,n-2);return u+=2,d(i),e=e.slice(n),u+=2,t({type:"comment",comment:i})}}return p.prototype.content=e,g(i),function(){var e,n=[];for(v(n);e=function(){var e=f(),n=g(r);if(n){if(b(),!g(o))return m("property missing ':'");var i=g(s),l=e({type:"declaration",property:c(n[0].replace(t,"")),value:i?c(i[0].replace(t,"")):""});return g(a),l}}();)!1!==e&&(n.push(e),v(n));return n}()}},5899:function(e,t,n){e=n.nmd(e);var i,r,o,s="__lodash_hash_undefined__",a="[object Arguments]",l="[object Array]",c="[object Boolean]",h="[object Date]",u="[object Error]",d="[object Function]",f="[object Map]",p="[object Number]",m="[object Object]",g="[object Promise]",v="[object RegExp]",b="[object Set]",y="[object String]",x="[object WeakMap]",w="[object ArrayBuffer]",k="[object DataView]",_=/^\[object .+?Constructor\]$/,z=/^(?:0|[1-9]\d*)$/,M={};M["[object Float32Array]"]=M["[object Float64Array]"]=M["[object Int8Array]"]=M["[object Int16Array]"]=M["[object Int32Array]"]=M["[object Uint8Array]"]=M["[object Uint8ClampedArray]"]=M["[object Uint16Array]"]=M["[object Uint32Array]"]=!0,M[a]=M[l]=M[w]=M[c]=M[k]=M[h]=M[u]=M[d]=M[f]=M[p]=M[m]=M[v]=M[b]=M[y]=M[x]=!1;var S="object"==typeof n.g&&n.g&&n.g.Object===Object&&n.g,C="object"==typeof self&&self&&self.Object===Object&&self,T=S||C||Function("return this")(),E=t&&!t.nodeType&&t,A=E&&e&&!e.nodeType&&e,O=A&&A.exports===E,j=O&&S.process,P=function(){try{return j&&j.binding&&j.binding("util")}catch(e){}}(),I=P&&P.isTypedArray;function $(e){var t=-1,n=Array(e.size);return e.forEach(function(e,i){n[++t]=[i,e]}),n}function N(e){var t=-1,n=Array(e.size);return e.forEach(function(e){n[++t]=e}),n}var L=Array.prototype,D=Function.prototype,H=Object.prototype,R=T["__core-js_shared__"],B=D.toString,V=H.hasOwnProperty,F=(i=/[^.]+$/.exec(R&&R.keys&&R.keys.IE_PROTO||""))?"Symbol(src)_1."+i:"",U=H.toString,W=RegExp("^"+B.call(V).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),q=O?T.Buffer:void 0,J=T.Symbol,Z=T.Uint8Array,Y=H.propertyIsEnumerable,Q=L.splice,X=J?J.toStringTag:void 0,G=Object.getOwnPropertySymbols,K=q?q.isBuffer:void 0,ee=(r=Object.keys,o=Object,function(e){return r(o(e))}),et=eM(T,"DataView"),en=eM(T,"Map"),ei=eM(T,"Promise"),er=eM(T,"Set"),eo=eM(T,"WeakMap"),es=eM(Object,"create"),ea=eT(et),el=eT(en),ec=eT(ei),eh=eT(er),eu=eT(eo),ed=J?J.prototype:void 0,ef=ed?ed.valueOf:void 0;function ep(e){var t=-1,n=null==e?0:e.length;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function em(e){var t=-1,n=null==e?0:e.length;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function eg(e){var t=-1,n=null==e?0:e.length;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function ev(e){var t=-1,n=null==e?0:e.length;for(this.__data__=new eg;++t<n;)this.add(e[t])}function eb(e){var t=this.__data__=new em(e);this.size=t.size}function ey(e,t){for(var n=e.length;n--;)if(eE(e[n][0],t))return n;return -1}function ex(e){return null==e?void 0===e?"[object Undefined]":"[object Null]":X&&X in Object(e)?function(e){var t=V.call(e,X),n=e[X];try{e[X]=void 0;var i=!0}catch(e){}var r=U.call(e);return i&&(t?e[X]=n:delete e[X]),r}(e):U.call(e)}function ew(e){return eN(e)&&ex(e)==a}function ek(e,t,n,i,r,o){var s=1&n,a=e.length,l=t.length;if(a!=l&&!(s&&l>a))return!1;var c=o.get(e);if(c&&o.get(t))return c==t;var h=-1,u=!0,d=2&n?new ev:void 0;for(o.set(e,t),o.set(t,e);++h<a;){var f=e[h],p=t[h];if(i)var m=s?i(p,f,h,t,e,o):i(f,p,h,e,t,o);if(void 0!==m){if(m)continue;u=!1;break}if(d){if(!function(e,t){for(var n=-1,i=null==e?0:e.length;++n<i;)if(t(e[n],n,e))return!0;return!1}(t,function(e,t){if(!d.has(t)&&(f===e||r(f,e,n,i,o)))return d.push(t)})){u=!1;break}}else if(!(f===p||r(f,p,n,i,o))){u=!1;break}}return o.delete(e),o.delete(t),u}function e_(e){var t;return t=function(e){return null!=e&&eI(e.length)&&!eP(e)?function(e,t){var n,i=eO(e),r=!i&&eA(e),o=!i&&!r&&ej(e),s=!i&&!r&&!o&&eL(e),a=i||r||o||s,l=a?function(e,t){for(var n=-1,i=Array(e);++n<e;)i[n]=t(n);return i}(e.length,String):[],c=l.length;for(var h in e)V.call(e,h)&&!(a&&("length"==h||o&&("offset"==h||"parent"==h)||s&&("buffer"==h||"byteLength"==h||"byteOffset"==h)||(n=null==(n=c)?9007199254740991:n)&&("number"==typeof h||z.test(h))&&h>-1&&h%1==0&&h<n))&&l.push(h);return l}(e):function(e){if(t=e&&e.constructor,e!==("function"==typeof t&&t.prototype||H))return ee(e);var t,n=[];for(var i in Object(e))V.call(e,i)&&"constructor"!=i&&n.push(i);return n}(e)}(e),eO(e)?t:function(e,t){for(var n=-1,i=t.length,r=e.length;++n<i;)e[r+n]=t[n];return e}(t,eS(e))}function ez(e,t){var n,i=e.__data__;return("string"==(n=typeof t)||"number"==n||"symbol"==n||"boolean"==n?"__proto__"!==t:null===t)?i["string"==typeof t?"string":"hash"]:i.map}function eM(e,t){var n=null==e?void 0:e[t];return!(!e$(n)||F&&F in n)&&(eP(n)?W:_).test(eT(n))?n:void 0}ep.prototype.clear=function(){this.__data__=es?es(null):{},this.size=0},ep.prototype.delete=function(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=t?1:0,t},ep.prototype.get=function(e){var t=this.__data__;if(es){var n=t[e];return n===s?void 0:n}return V.call(t,e)?t[e]:void 0},ep.prototype.has=function(e){var t=this.__data__;return es?void 0!==t[e]:V.call(t,e)},ep.prototype.set=function(e,t){var n=this.__data__;return this.size+=this.has(e)?0:1,n[e]=es&&void 0===t?s:t,this},em.prototype.clear=function(){this.__data__=[],this.size=0},em.prototype.delete=function(e){var t=this.__data__,n=ey(t,e);return!(n<0)&&(n==t.length-1?t.pop():Q.call(t,n,1),--this.size,!0)},em.prototype.get=function(e){var t=this.__data__,n=ey(t,e);return n<0?void 0:t[n][1]},em.prototype.has=function(e){return ey(this.__data__,e)>-1},em.prototype.set=function(e,t){var n=this.__data__,i=ey(n,e);return i<0?(++this.size,n.push([e,t])):n[i][1]=t,this},eg.prototype.clear=function(){this.size=0,this.__data__={hash:new ep,map:new(en||em),string:new ep}},eg.prototype.delete=function(e){var t=ez(this,e).delete(e);return this.size-=t?1:0,t},eg.prototype.get=function(e){return ez(this,e).get(e)},eg.prototype.has=function(e){return ez(this,e).has(e)},eg.prototype.set=function(e,t){var n=ez(this,e),i=n.size;return n.set(e,t),this.size+=n.size==i?0:1,this},ev.prototype.add=ev.prototype.push=function(e){return this.__data__.set(e,s),this},ev.prototype.has=function(e){return this.__data__.has(e)},eb.prototype.clear=function(){this.__data__=new em,this.size=0},eb.prototype.delete=function(e){var t=this.__data__,n=t.delete(e);return this.size=t.size,n},eb.prototype.get=function(e){return this.__data__.get(e)},eb.prototype.has=function(e){return this.__data__.has(e)},eb.prototype.set=function(e,t){var n=this.__data__;if(n instanceof em){var i=n.__data__;if(!en||i.length<199)return i.push([e,t]),this.size=++n.size,this;n=this.__data__=new eg(i)}return n.set(e,t),this.size=n.size,this};var eS=G?function(e){return null==e?[]:function(e,t){for(var n=-1,i=null==e?0:e.length,r=0,o=[];++n<i;){var s=e[n];t(s,n,e)&&(o[r++]=s)}return o}(G(e=Object(e)),function(t){return Y.call(e,t)})}:function(){return[]},eC=ex;function eT(e){if(null!=e){try{return B.call(e)}catch(e){}try{return e+""}catch(e){}}return""}function eE(e,t){return e===t||e!=e&&t!=t}(et&&eC(new et(new ArrayBuffer(1)))!=k||en&&eC(new en)!=f||ei&&eC(ei.resolve())!=g||er&&eC(new er)!=b||eo&&eC(new eo)!=x)&&(eC=function(e){var t=ex(e),n=t==m?e.constructor:void 0,i=n?eT(n):"";if(i)switch(i){case ea:return k;case el:return f;case ec:return g;case eh:return b;case eu:return x}return t});var eA=ew(function(){return arguments}())?ew:function(e){return eN(e)&&V.call(e,"callee")&&!Y.call(e,"callee")},eO=Array.isArray,ej=K||function(){return!1};function eP(e){if(!e$(e))return!1;var t=ex(e);return t==d||"[object GeneratorFunction]"==t||"[object AsyncFunction]"==t||"[object Proxy]"==t}function eI(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=9007199254740991}function e$(e){var t=typeof e;return null!=e&&("object"==t||"function"==t)}function eN(e){return null!=e&&"object"==typeof e}var eL=I?function(e){return I(e)}:function(e){return eN(e)&&eI(e.length)&&!!M[ex(e)]};e.exports=function(e,t){return function e(t,n,i,r,o){return t===n||(null!=t&&null!=n&&(eN(t)||eN(n))?function(e,t,n,i,r,o){var s=eO(e),d=eO(t),g=s?l:eC(e),x=d?l:eC(t);g=g==a?m:g,x=x==a?m:x;var _=g==m,z=x==m,M=g==x;if(M&&ej(e)){if(!ej(t))return!1;s=!0,_=!1}if(M&&!_)return o||(o=new eb),s||eL(e)?ek(e,t,n,i,r,o):function(e,t,n,i,r,o,s){switch(n){case k:if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)break;e=e.buffer,t=t.buffer;case w:if(e.byteLength!=t.byteLength||!o(new Z(e),new Z(t)))break;return!0;case c:case h:case p:return eE(+e,+t);case u:return e.name==t.name&&e.message==t.message;case v:case y:return e==t+"";case f:var a=$;case b:var l=1&i;if(a||(a=N),e.size!=t.size&&!l)break;var d=s.get(e);if(d)return d==t;i|=2,s.set(e,t);var m=ek(a(e),a(t),i,r,o,s);return s.delete(e),m;case"[object Symbol]":if(ef)return ef.call(e)==ef.call(t)}return!1}(e,t,g,n,i,r,o);if(!(1&n)){var S=_&&V.call(e,"__wrapped__"),C=z&&V.call(t,"__wrapped__");if(S||C){var T=S?e.value():e,E=C?t.value():t;return o||(o=new eb),r(T,E,n,i,o)}}return!!M&&(o||(o=new eb),function(e,t,n,i,r,o){var s=1&n,a=e_(e),l=a.length;if(l!=e_(t).length&&!s)return!1;for(var c=l;c--;){var h=a[c];if(!(s?h in t:V.call(t,h)))return!1}var u=o.get(e);if(u&&o.get(t))return u==t;var d=!0;o.set(e,t),o.set(t,e);for(var f=s;++c<l;){var p=e[h=a[c]],m=t[h];if(i)var g=s?i(m,p,h,t,e,o):i(p,m,h,e,t,o);if(!(void 0===g?p===m||r(p,m,n,i,o):g)){d=!1;break}f||(f="constructor"==h)}if(d&&!f){var v=e.constructor,b=t.constructor;v!=b&&"constructor"in e&&"constructor"in t&&!("function"==typeof v&&v instanceof v&&"function"==typeof b&&b instanceof b)&&(d=!1)}return o.delete(e),o.delete(t),d}(e,t,n,i,r,o))}(t,n,i,r,e,o):t!=t&&n!=n)}(e,t)}},19653:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]])},92297:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]])},69364:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]])},18362:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]])},68594:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]])},9186:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]])},10298:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]])},61698:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Link",[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",key:"1cjeqo"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",key:"19qd67"}]])},34880:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("ListTree",[["path",{d:"M21 12h-8",key:"1bmf0i"}],["path",{d:"M21 6H8",key:"1pqkrb"}],["path",{d:"M21 18h-8",key:"1tm79t"}],["path",{d:"M3 6v4c0 1.1.9 2 2 2h3",key:"1ywdgy"}],["path",{d:"M3 10v6c0 1.1.9 2 2 2h3",key:"2wc746"}]])},28289:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("MessageSquareWarning",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v2",key:"stiyo7"}],["path",{d:"M12 13h.01",key:"y0uutt"}]])},67616:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]])},86997:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("MousePointerClick",[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]])},54627:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Paintbrush",[["path",{d:"m14.622 17.897-10.68-2.913",key:"vj2p1u"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",key:"18tc5c"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",key:"ytzfxy"}]])},8606:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Paperclip",[["path",{d:"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",key:"1u3ebp"}]])},99186:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]])},69598:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]])},89668:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Redo",[["path",{d:"M21 7v6h-6",key:"3ptur4"}],["path",{d:"M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7",key:"1kgawr"}]])},39429:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]])},99127:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]])},95281:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Smile",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}]])},84325:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("TextCursorInput",[["path",{d:"M5 4h1a3 3 0 0 1 3 3 3 3 0 0 1 3-3h1",key:"18xjzo"}],["path",{d:"M13 20h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H5",key:"fj48gi"}],["path",{d:"M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1",key:"1n9rhb"}],["path",{d:"M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7",key:"13ksps"}],["path",{d:"M9 7v10",key:"1vc8ob"}]])},40855:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Trash",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}]])},11822:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("Undo",[["path",{d:"M3 7v6h6",key:"1v2h90"}],["path",{d:"M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13",key:"1r6uu6"}]])},34860:function(e,t,n){"use strict";n.r(t),n.d(t,{default:function(){return i}});let i=(0,n(18159).Z)("View",[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2",key:"mrq65r"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2",key:"be3xqs"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",key:"11ak4c"}]])},57501:function(){},74049:function(e,t,n){"use strict";var i=n(36257);function r(){}function o(){}o.resetWarningCache=r,e.exports=function(){function e(e,t,n,r,o,s){if(s!==i){var a=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw a.name="Invariant Violation",a}}function t(){return e}e.isRequired=e;var n={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:o,resetWarningCache:r};return n.PropTypes=n,n}},40507:function(e,t,n){e.exports=n(74049)()},36257:function(e){"use strict";e.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},84987:function(e,t,n){"use strict";n.d(t,{Z:function(){return _}});var i=n(45929),r=n(71131),o=n(75271),s=o.useLayoutEffect,a=function(e){var t=o.useRef(e);return s(function(){t.current=e}),t},l=function(e,t){if("function"==typeof e){e(t);return}e.current=t},c=function(e,t){var n=o.useRef();return o.useCallback(function(i){e.current=i,n.current&&l(n.current,null),n.current=t,t&&l(t,i)},[t])},h={"min-height":"0","max-height":"none",height:"0",visibility:"hidden",overflow:"hidden",position:"absolute","z-index":"-1000",top:"0",right:"0",display:"block"},u=function(e){Object.keys(h).forEach(function(t){e.style.setProperty(t,h[t],"important")})},d=null,f=function(e,t){var n=e.scrollHeight;return"border-box"===t.sizingStyle.boxSizing?n+t.borderSize:n-t.paddingSize},p=function(){},m=["borderBottomWidth","borderLeftWidth","borderRightWidth","borderTopWidth","boxSizing","fontFamily","fontSize","fontStyle","fontWeight","letterSpacing","lineHeight","paddingBottom","paddingLeft","paddingRight","paddingTop","tabSize","textIndent","textRendering","textTransform","width","wordBreak","wordSpacing","scrollbarGutter"],g=!!document.documentElement.currentStyle,v=function(e){var t=window.getComputedStyle(e);if(null===t)return null;var n=m.reduce(function(e,n){return e[n]=t[n],e},{}),i=n.boxSizing;if(""===i)return null;g&&"border-box"===i&&(n.width=parseFloat(n.width)+parseFloat(n.borderRightWidth)+parseFloat(n.borderLeftWidth)+parseFloat(n.paddingRight)+parseFloat(n.paddingLeft)+"px");var r=parseFloat(n.paddingBottom)+parseFloat(n.paddingTop),o=parseFloat(n.borderBottomWidth)+parseFloat(n.borderTopWidth);return{sizingStyle:n,paddingSize:r,borderSize:o}};function b(e,t,n){var i=a(n);o.useLayoutEffect(function(){var n=function(e){return i.current(e)};if(e)return e.addEventListener(t,n),function(){return e.removeEventListener(t,n)}},[])}var y=function(e,t){b(document.body,"reset",function(n){e.current.form===n.target&&t(n)})},x=function(e){b(window,"resize",e)},w=function(e){b(document.fonts,"loadingdone",e)},k=["cacheMeasurements","maxRows","minRows","onChange","onHeightChange"],_=o.forwardRef(function(e,t){var n=e.cacheMeasurements,s=e.maxRows,a=e.minRows,l=e.onChange,h=void 0===l?p:l,m=e.onHeightChange,g=void 0===m?p:m,b=(0,r.Z)(e,k),_=void 0!==b.value,z=o.useRef(null),M=c(z,t),S=o.useRef(0),C=o.useRef(),T=function(){var e,t,i,r,o,l,c,h,p,m,b,y=z.current,x=n&&C.current?C.current:v(y);if(x){C.current=x;var w=(e=y.value||y.placeholder||"x",void 0===(t=a)&&(t=1),void 0===(i=s)&&(i=1/0),d||((d=document.createElement("textarea")).setAttribute("tabindex","-1"),d.setAttribute("aria-hidden","true"),u(d)),null===d.parentNode&&document.body.appendChild(d),r=x.paddingSize,o=x.borderSize,c=(l=x.sizingStyle).boxSizing,Object.keys(l).forEach(function(e){d.style[e]=l[e]}),u(d),d.value=e,h=f(d,x),d.value=e,h=f(d,x),d.value="x",m=(p=d.scrollHeight-r)*t,"border-box"===c&&(m=m+r+o),h=Math.max(m,h),b=p*i,"border-box"===c&&(b=b+r+o),[h=Math.min(b,h),p]),k=w[0],_=w[1];S.current!==k&&(S.current=k,y.style.setProperty("height",k+"px","important"),g(k,{rowHeight:_}))}};return o.useLayoutEffect(T),y(z,function(){if(!_){var e=z.current.value;requestAnimationFrame(function(){var t=z.current;t&&e!==t.value&&T()})}}),x(T),w(T),o.createElement("textarea",(0,i.Z)({},b,{onChange:function(e){_||T(),h(e)},ref:M}))})},23347:function(e,t,n){"use strict";t.Z=void 0;var i=a(n(5899)),r=a(n(75271)),o=a(n(40507)),s=a(n(63735));function a(e){return e&&e.__esModule?e:{default:e}}function l(e){return(l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function c(e){return(c=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function h(e,t){return(h=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function u(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var d=function(e){var t;function n(e){var t,i;return!function(e,t){if(!(e instanceof t))throw TypeError("Cannot call a class as a function")}(this,n),t=(i=c(n).call(this,e))&&("object"===l(i)||"function"==typeof i)?i:function(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(this),e.noWrapper?t.childrenRefs={}:t.rootRef=r.default.createRef(),t}return!function(e,t){if("function"!=typeof t&&null!==t)throw TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&h(e,t)}(n,e),t=[{key:"_parseTwemoji",value:function(){if(this.props.noWrapper)for(var e in this.childrenRefs){var t=this.childrenRefs[e].current;s.default.parse(t,this.props.options)}else{var n=this.rootRef.current;s.default.parse(n,this.props.options)}}},{key:"componentDidUpdate",value:function(e){(0,i.default)(this.props,e)||this._parseTwemoji()}},{key:"componentDidMount",value:function(){this._parseTwemoji()}},{key:"render",value:function(){var e=this,t=this.props,n=t.children,i=t.noWrapper,o=t.tag,s=function(e,t){if(null==e)return{};var n,i,r=function(e,t){if(null==e)return{};var n,i,r={},o=Object.keys(e);for(i=0;i<o.length;i++)n=o[i],t.indexOf(n)>=0||(r[n]=e[n]);return r}(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(i=0;i<o.length;i++)n=o[i],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}(t,["children","noWrapper","tag"]);return i?r.default.createElement(r.default.Fragment,null,r.default.Children.map(n,function(t,n){return"string"==typeof t?(console.warn("Twemoji can't parse string child when noWrapper is set. Skipping child \"".concat(t,'"')),t):(e.childrenRefs[n]=e.childrenRefs[n]||r.default.createRef(),r.default.cloneElement(t,{ref:e.childrenRefs[n]}))})):(delete s.options,r.default.createElement(o,function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},i=Object.keys(n);"function"==typeof Object.getOwnPropertySymbols&&(i=i.concat(Object.getOwnPropertySymbols(n).filter(function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),i.forEach(function(t){u(e,t,n[t])})}return e}({ref:this.rootRef},s),n))}}],function(e,t){for(var n=0;n<t.length;n++){var i=t[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}(n.prototype,t),n}(r.default.Component);t.Z=d,u(d,"propTypes",{children:o.default.node,noWrapper:o.default.bool,options:o.default.object,tag:o.default.string}),u(d,"defaultProps",{tag:"div"})},14228:function(e,t,n){"use strict";var i=(this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}})(n(78954)),r=n(51585);function o(e,t){var n={};return e&&"string"==typeof e&&(0,i.default)(e,function(e,i){e&&i&&(n[(0,r.camelCase)(e,t)]=i)}),n}o.default=o,e.exports=o},51585:function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,i=/-([a-z])/g,r=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,s=/^-(ms)-/,a=function(e,t){return t.toUpperCase()},l=function(e,t){return"".concat(t,"-")};t.camelCase=function(e,t){var c;return(void 0===t&&(t={}),!(c=e)||r.test(c)||n.test(c))?e:(e=e.toLowerCase(),(e=t.reactCompat?e.replace(s,l):e.replace(o,l)).replace(i,a))}},78954:function(e,t,n){"use strict";var i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e,t){let n=null;if(!e||"string"!=typeof e)return n;let i=(0,r.default)(e),o="function"==typeof t;return i.forEach(e=>{if("declaration"!==e.type)return;let{property:i,value:r}=e;o?t(i,r,e):r&&((n=n||{})[i]=r)}),n};let r=i(n(59703))},63735:function(e,t,n){"use strict";n.r(t);var i=function(){var e={base:"https://twemoji.maxcdn.com/v/14.0.1/",ext:".png",size:"72x72",className:"emoji",convert:{fromCodePoint:function(e){var t="string"==typeof e?parseInt(e,16):e;return t<65536?a(t):a(55296+((t-=65536)>>10),56320+(1023&t))},toCodePoint:p},onerror:function(){this.parentNode&&this.parentNode.replaceChild(l(this.alt,!1),this)},parse:function(t,i){var r;return i&&"function"!=typeof i||(i={callback:i}),("string"==typeof t?function(e,t){return f(e,function(e){var n,i,r=e,s=h(e),a=t.callback(s,t);if(s&&a){for(i in r="<img ".concat('class="',t.className,'" ','draggable="false" ','alt="',e,'"',' src="',a,'"'),n=t.attributes(e,s))n.hasOwnProperty(i)&&0!==i.indexOf("on")&&-1===r.indexOf(" "+i+"=")&&(r=r.concat(" ",i,'="',n[i].replace(o,u),'"'));r=r.concat("/>")}return r})}:function(e,t){for(var i,r,o,a,c,u,d,f,p,m,g,v,b,y=function e(t,n){for(var i,r,o=t.childNodes,a=o.length;a--;)3===(r=(i=o[a]).nodeType)?n.push(i):1!==r||"ownerSVGElement"in i||s.test(i.nodeName.toLowerCase())||e(i,n);return n}(e,[]),x=y.length;x--;){for(o=!1,a=document.createDocumentFragment(),u=(c=y[x]).nodeValue,f=0;d=n.exec(u);){if((p=d.index)!==f&&a.appendChild(l(u.slice(f,p),!0)),v=h(g=d[0]),f=p+g.length,b=t.callback(v,t),v&&b){for(r in(m=new Image).onerror=t.onerror,m.setAttribute("draggable","false"),i=t.attributes(g,v))i.hasOwnProperty(r)&&0!==r.indexOf("on")&&!m.hasAttribute(r)&&m.setAttribute(r,i[r]);m.className=t.className,m.alt=g,m.src=b,o=!0,a.appendChild(m)}m||a.appendChild(l(g,!1)),m=null}o&&(f<u.length&&a.appendChild(l(u.slice(f),!0)),c.parentNode.replaceChild(a,c))}return e})(t,{callback:i.callback||c,attributes:"function"==typeof i.attributes?i.attributes:d,base:"string"==typeof i.base?i.base:e.base,ext:i.ext||e.ext,size:i.folder||("number"==typeof(r=i.size||e.size)?r+"x"+r:r),className:i.className||e.className,onerror:i.onerror||e.onerror})},replace:f,test:function(e){n.lastIndex=0;var t=n.test(e);return n.lastIndex=0,t}},t={"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"},n=/(?:\ud83d\udc68\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83e\uddd1\ud83c[\udffc-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83e\uddd1\ud83c[\udffb\udffd-\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83e\uddd1\ud83c[\udffb\udffc\udffe\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83e\uddd1\ud83c[\udffb-\udffd\udfff]|\ud83e\uddd1\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83e\uddd1\ud83c[\udffb-\udffe]|\ud83d\udc68\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc68\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc68\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc68\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc68\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83d\udc69\ud83c[\udffb-\udfff]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffe]|\ud83e\uddd1\ud83c\udffb\u200d\u2764\ufe0f\u200d\ud83e\uddd1\ud83c[\udffc-\udfff]|\ud83e\uddd1\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\u2764\ufe0f\u200d\ud83e\uddd1\ud83c[\udffb\udffd-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\u2764\ufe0f\u200d\ud83e\uddd1\ud83c[\udffb\udffc\udffe\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\u2764\ufe0f\u200d\ud83e\uddd1\ud83c[\udffb-\udffd\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udfff\u200d\u2764\ufe0f\u200d\ud83e\uddd1\ud83c[\udffb-\udffe]|\ud83e\uddd1\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d[\udc68\udc69]|\ud83e\udef1\ud83c\udffb\u200d\ud83e\udef2\ud83c[\udffc-\udfff]|\ud83e\udef1\ud83c\udffc\u200d\ud83e\udef2\ud83c[\udffb\udffd-\udfff]|\ud83e\udef1\ud83c\udffd\u200d\ud83e\udef2\ud83c[\udffb\udffc\udffe\udfff]|\ud83e\udef1\ud83c\udffe\u200d\ud83e\udef2\ud83c[\udffb-\udffd\udfff]|\ud83e\udef1\ud83c\udfff\u200d\ud83e\udef2\ud83c[\udffb-\udffe]|\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc68|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d[\udc68\udc69]|\ud83e\uddd1\u200d\ud83e\udd1d\u200d\ud83e\uddd1|\ud83d\udc6b\ud83c[\udffb-\udfff]|\ud83d\udc6c\ud83c[\udffb-\udfff]|\ud83d\udc6d\ud83c[\udffb-\udfff]|\ud83d\udc8f\ud83c[\udffb-\udfff]|\ud83d\udc91\ud83c[\udffb-\udfff]|\ud83e\udd1d\ud83c[\udffb-\udfff]|\ud83d[\udc6b-\udc6d\udc8f\udc91]|\ud83e\udd1d)|(?:\ud83d[\udc68\udc69]|\ud83e\uddd1)(?:\ud83c[\udffb-\udfff])?\u200d(?:\u2695\ufe0f|\u2696\ufe0f|\u2708\ufe0f|\ud83c[\udf3e\udf73\udf7c\udf84\udf93\udfa4\udfa8\udfeb\udfed]|\ud83d[\udcbb\udcbc\udd27\udd2c\ude80\ude92]|\ud83e[\uddaf-\uddb3\uddbc\uddbd])|(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75]|\u26f9)((?:\ud83c[\udffb-\udfff]|\ufe0f)\u200d[\u2640\u2642]\ufe0f)|(?:\ud83c[\udfc3\udfc4\udfca]|\ud83d[\udc6e\udc70\udc71\udc73\udc77\udc81\udc82\udc86\udc87\ude45-\ude47\ude4b\ude4d\ude4e\udea3\udeb4-\udeb6]|\ud83e[\udd26\udd35\udd37-\udd39\udd3d\udd3e\uddb8\uddb9\uddcd-\uddcf\uddd4\uddd6-\udddd])(?:\ud83c[\udffb-\udfff])?\u200d[\u2640\u2642]\ufe0f|(?:\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f|\ud83c\udff3\ufe0f\u200d\ud83c\udf08|\ud83d\ude36\u200d\ud83c\udf2b\ufe0f|\u2764\ufe0f\u200d\ud83d\udd25|\u2764\ufe0f\u200d\ud83e\ude79|\ud83c\udff4\u200d\u2620\ufe0f|\ud83d\udc15\u200d\ud83e\uddba|\ud83d\udc3b\u200d\u2744\ufe0f|\ud83d\udc41\u200d\ud83d\udde8|\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc6f\u200d\u2640\ufe0f|\ud83d\udc6f\u200d\u2642\ufe0f|\ud83d\ude2e\u200d\ud83d\udca8|\ud83d\ude35\u200d\ud83d\udcab|\ud83e\udd3c\u200d\u2640\ufe0f|\ud83e\udd3c\u200d\u2642\ufe0f|\ud83e\uddde\u200d\u2640\ufe0f|\ud83e\uddde\u200d\u2642\ufe0f|\ud83e\udddf\u200d\u2640\ufe0f|\ud83e\udddf\u200d\u2642\ufe0f|\ud83d\udc08\u200d\u2b1b)|[#*0-9]\ufe0f?\u20e3|(?:[©®\u2122\u265f]\ufe0f)|(?:\ud83c[\udc04\udd70\udd71\udd7e\udd7f\ude02\ude1a\ude2f\ude37\udf21\udf24-\udf2c\udf36\udf7d\udf96\udf97\udf99-\udf9b\udf9e\udf9f\udfcd\udfce\udfd4-\udfdf\udff3\udff5\udff7]|\ud83d[\udc3f\udc41\udcfd\udd49\udd4a\udd6f\udd70\udd73\udd76-\udd79\udd87\udd8a-\udd8d\udda5\udda8\uddb1\uddb2\uddbc\uddc2-\uddc4\uddd1-\uddd3\udddc-\uddde\udde1\udde3\udde8\uddef\uddf3\uddfa\udecb\udecd-\udecf\udee0-\udee5\udee9\udef0\udef3]|[\u203c\u2049\u2139\u2194-\u2199\u21a9\u21aa\u231a\u231b\u2328\u23cf\u23ed-\u23ef\u23f1\u23f2\u23f8-\u23fa\u24c2\u25aa\u25ab\u25b6\u25c0\u25fb-\u25fe\u2600-\u2604\u260e\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262a\u262e\u262f\u2638-\u263a\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267b\u267f\u2692-\u2697\u2699\u269b\u269c\u26a0\u26a1\u26a7\u26aa\u26ab\u26b0\u26b1\u26bd\u26be\u26c4\u26c5\u26c8\u26cf\u26d1\u26d3\u26d4\u26e9\u26ea\u26f0-\u26f5\u26f8\u26fa\u26fd\u2702\u2708\u2709\u270f\u2712\u2714\u2716\u271d\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u2764\u27a1\u2934\u2935\u2b05-\u2b07\u2b1b\u2b1c\u2b50\u2b55\u3030\u303d\u3297\u3299])(?:\ufe0f|(?!\ufe0e))|(?:(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75\udd90]|[\u261d\u26f7\u26f9\u270c\u270d])(?:\ufe0f|(?!\ufe0e))|(?:\ud83c[\udf85\udfc2-\udfc4\udfc7\udfca]|\ud83d[\udc42\udc43\udc46-\udc50\udc66-\udc69\udc6e\udc70-\udc78\udc7c\udc81-\udc83\udc85-\udc87\udcaa\udd7a\udd95\udd96\ude45-\ude47\ude4b-\ude4f\udea3\udeb4-\udeb6\udec0\udecc]|\ud83e[\udd0c\udd0f\udd18-\udd1c\udd1e\udd1f\udd26\udd30-\udd39\udd3d\udd3e\udd77\uddb5\uddb6\uddb8\uddb9\uddbb\uddcd-\uddcf\uddd1-\udddd\udec3-\udec5\udef0-\udef6]|[\u270a\u270b]))(?:\ud83c[\udffb-\udfff])?|(?:\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc73\udb40\udc63\udb40\udc74\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc77\udb40\udc6c\udb40\udc73\udb40\udc7f|\ud83c\udde6\ud83c[\udde8-\uddec\uddee\uddf1\uddf2\uddf4\uddf6-\uddfa\uddfc\uddfd\uddff]|\ud83c\udde7\ud83c[\udde6\udde7\udde9-\uddef\uddf1-\uddf4\uddf6-\uddf9\uddfb\uddfc\uddfe\uddff]|\ud83c\udde8\ud83c[\udde6\udde8\udde9\uddeb-\uddee\uddf0-\uddf5\uddf7\uddfa-\uddff]|\ud83c\udde9\ud83c[\uddea\uddec\uddef\uddf0\uddf2\uddf4\uddff]|\ud83c\uddea\ud83c[\udde6\udde8\uddea\uddec\udded\uddf7-\uddfa]|\ud83c\uddeb\ud83c[\uddee-\uddf0\uddf2\uddf4\uddf7]|\ud83c\uddec\ud83c[\udde6\udde7\udde9-\uddee\uddf1-\uddf3\uddf5-\uddfa\uddfc\uddfe]|\ud83c\udded\ud83c[\uddf0\uddf2\uddf3\uddf7\uddf9\uddfa]|\ud83c\uddee\ud83c[\udde8-\uddea\uddf1-\uddf4\uddf6-\uddf9]|\ud83c\uddef\ud83c[\uddea\uddf2\uddf4\uddf5]|\ud83c\uddf0\ud83c[\uddea\uddec-\uddee\uddf2\uddf3\uddf5\uddf7\uddfc\uddfe\uddff]|\ud83c\uddf1\ud83c[\udde6-\udde8\uddee\uddf0\uddf7-\uddfb\uddfe]|\ud83c\uddf2\ud83c[\udde6\udde8-\udded\uddf0-\uddff]|\ud83c\uddf3\ud83c[\udde6\udde8\uddea-\uddec\uddee\uddf1\uddf4\uddf5\uddf7\uddfa\uddff]|\ud83c\uddf4\ud83c\uddf2|\ud83c\uddf5\ud83c[\udde6\uddea-\udded\uddf0-\uddf3\uddf7-\uddf9\uddfc\uddfe]|\ud83c\uddf6\ud83c\udde6|\ud83c\uddf7\ud83c[\uddea\uddf4\uddf8\uddfa\uddfc]|\ud83c\uddf8\ud83c[\udde6-\uddea\uddec-\uddf4\uddf7-\uddf9\uddfb\uddfd-\uddff]|\ud83c\uddf9\ud83c[\udde6\udde8\udde9\uddeb-\udded\uddef-\uddf4\uddf7\uddf9\uddfb\uddfc\uddff]|\ud83c\uddfa\ud83c[\udde6\uddec\uddf2\uddf3\uddf8\uddfe\uddff]|\ud83c\uddfb\ud83c[\udde6\udde8\uddea\uddec\uddee\uddf3\uddfa]|\ud83c\uddfc\ud83c[\uddeb\uddf8]|\ud83c\uddfd\ud83c\uddf0|\ud83c\uddfe\ud83c[\uddea\uddf9]|\ud83c\uddff\ud83c[\udde6\uddf2\uddfc]|\ud83c[\udccf\udd8e\udd91-\udd9a\udde6-\uddff\ude01\ude32-\ude36\ude38-\ude3a\ude50\ude51\udf00-\udf20\udf2d-\udf35\udf37-\udf7c\udf7e-\udf84\udf86-\udf93\udfa0-\udfc1\udfc5\udfc6\udfc8\udfc9\udfcf-\udfd3\udfe0-\udff0\udff4\udff8-\udfff]|\ud83d[\udc00-\udc3e\udc40\udc44\udc45\udc51-\udc65\udc6a\udc6f\udc79-\udc7b\udc7d-\udc80\udc84\udc88-\udc8e\udc90\udc92-\udca9\udcab-\udcfc\udcff-\udd3d\udd4b-\udd4e\udd50-\udd67\udda4\uddfb-\ude44\ude48-\ude4a\ude80-\udea2\udea4-\udeb3\udeb7-\udebf\udec1-\udec5\uded0-\uded2\uded5-\uded7\udedd-\udedf\udeeb\udeec\udef4-\udefc\udfe0-\udfeb\udff0]|\ud83e[\udd0d\udd0e\udd10-\udd17\udd20-\udd25\udd27-\udd2f\udd3a\udd3c\udd3f-\udd45\udd47-\udd76\udd78-\uddb4\uddb7\uddba\uddbc-\uddcc\uddd0\uddde-\uddff\ude70-\ude74\ude78-\ude7c\ude80-\ude86\ude90-\udeac\udeb0-\udeba\udec0-\udec2\uded0-\uded9\udee0-\udee7]|[\u23e9-\u23ec\u23f0\u23f3\u267e\u26ce\u2705\u2728\u274c\u274e\u2753-\u2755\u2795-\u2797\u27b0\u27bf\ue50a])|\ufe0f/g,i=/\uFE0F/g,r=String.fromCharCode(8205),o=/[&<>'"]/g,s=/^(?:iframe|noframes|noscript|script|select|style|textarea)$/,a=String.fromCharCode;return e;function l(e,t){return document.createTextNode(t?e.replace(i,""):e)}function c(e,t){return"".concat(t.base,t.size,"/",e,t.ext)}function h(e){return p(0>e.indexOf(r)?e.replace(i,""):e)}function u(e){return t[e]}function d(){return null}function f(e,t){return String(e).replace(n,t)}function p(e,t){for(var n=[],i=0,r=0,o=0;o<e.length;)i=e.charCodeAt(o++),r?(n.push((65536+(r-55296<<10)+(i-56320)).toString(16)),r=0):55296<=i&&i<=56319?r=i:n.push(i.toString(16));return n.join(t||"-")}}();t.default=i},5460:function(e,t,n){"use strict";var i=n(75271),r="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=i.useState,s=i.useEffect,a=i.useLayoutEffect,l=i.useDebugValue;function c(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch(e){return!0}}var h="undefined"==typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var n=t(),i=o({inst:{value:n,getSnapshot:t}}),r=i[0].inst,h=i[1];return a(function(){r.value=n,r.getSnapshot=t,c(r)&&h({inst:r})},[e,n,t]),s(function(){return c(r)&&h({inst:r}),e(function(){c(r)&&h({inst:r})})},[e]),l(n),n};t.useSyncExternalStore=void 0!==i.useSyncExternalStore?i.useSyncExternalStore:h},50095:function(e,t,n){"use strict";var i=n(75271),r=n(59207),o="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},s=r.useSyncExternalStore,a=i.useRef,l=i.useEffect,c=i.useMemo,h=i.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,n,i,r){var u=a(null);if(null===u.current){var d={hasValue:!1,value:null};u.current=d}else d=u.current;var f=s(e,(u=c(function(){function e(e){if(!l){if(l=!0,s=e,e=i(e),void 0!==r&&d.hasValue){var t=d.value;if(r(t,e))return a=t}return a=e}if(t=a,o(s,e))return t;var n=i(e);return void 0!==r&&r(t,n)?(s=e,t):(s=e,a=n)}var s,a,l=!1,c=void 0===n?null:n;return[function(){return e(t())},null===c?void 0:function(){return e(c())}]},[t,n,i,r]))[0],u[1]);return l(function(){d.hasValue=!0,d.value=f},[f]),h(f),f}},59207:function(e,t,n){"use strict";e.exports=n(5460)},60425:function(e,t,n){"use strict";e.exports=n(50095)},45929:function(e,t,n){"use strict";function i(){return(i=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)({}).hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e}).apply(null,arguments)}n.d(t,{Z:function(){return i}})},71131:function(e,t,n){"use strict";function i(e,t){if(null==e)return{};var n={};for(var i in e)if(({}).hasOwnProperty.call(e,i)){if(-1!==t.indexOf(i))continue;n[i]=e[i]}return n}n.d(t,{Z:function(){return i}})},59310:function(e,t,n){"use strict";n.d(t,{AV:function(){return I},ap:function(){return j}});var i=n(98495),r=n(27061);class o{constructor(e,t,n,i,r,o,s,a,l,c=0,h){this.p=e,this.stack=t,this.state=n,this.reducePos=i,this.pos=r,this.score=o,this.buffer=s,this.bufferBase=a,this.curContext=l,this.lookAhead=c,this.parent=h}toString(){return`[${this.stack.filter((e,t)=>t%3==0).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`}static start(e,t,n=0){let i=e.parser.context;return new o(e,[],t,n,n,0,[],0,i?new s(i,i.start):null,0,null)}get context(){return this.curContext?this.curContext.context:null}pushState(e,t){this.stack.push(this.state,t,this.bufferBase+this.buffer.length),this.state=e}reduce(e){var t;let n=e>>19,i=65535&e,{parser:r}=this.p,o=this.reducePos<this.pos-25&&this.setLookAhead(this.pos),s=r.dynamicPrecedence(i);if(s&&(this.score+=s),0==n){i<r.minRepeatTerm&&this.reducePos<this.pos&&(this.reducePos=this.pos),this.pushState(r.getGoto(this.state,i,!0),this.reducePos),i<r.minRepeatTerm&&this.storeNode(i,this.reducePos,this.reducePos,o?8:4,!0),this.reduceContext(i,this.reducePos);return}let a=this.stack.length-(n-1)*3-(262144&e?6:0),l=a?this.stack[a-2]:this.p.ranges[0].from;i<r.minRepeatTerm&&l==this.reducePos&&this.reducePos<this.pos&&(this.reducePos=this.pos);let c=this.reducePos-l;c>=2e3&&!(null===(t=this.p.parser.nodeSet.types[i])||void 0===t?void 0:t.isAnonymous)&&(l==this.p.lastBigReductionStart?(this.p.bigReductionCount++,this.p.lastBigReductionSize=c):this.p.lastBigReductionSize<c&&(this.p.bigReductionCount=1,this.p.lastBigReductionStart=l,this.p.lastBigReductionSize=c));let h=a?this.stack[a-1]:0,u=this.bufferBase+this.buffer.length-h;if(i<r.minRepeatTerm||131072&e){let e=r.stateFlag(this.state,1)?this.pos:this.reducePos;this.storeNode(i,l,e,u+4,!0)}if(262144&e)this.state=this.stack[a];else{let e=this.stack[a-3];this.state=r.getGoto(e,i,!0)}for(;this.stack.length>a;)this.stack.pop();this.reduceContext(i,l)}storeNode(e,t,n,i=4,r=!1){if(0==e&&(!this.stack.length||this.stack[this.stack.length-1]<this.buffer.length+this.bufferBase)){let e=this.buffer.length;if(e>0&&0==this.buffer[e-4]&&this.buffer[e-1]>-1){if(t==n)return;if(this.buffer[e-2]>=t){this.buffer[e-2]=n;return}}}if(r&&this.pos!=n){let r=this.buffer.length;if(r>0&&(0!=this.buffer[r-4]||this.buffer[r-1]<0)){let e=!1;for(let t=r;t>0&&this.buffer[t-2]>n;t-=4)if(this.buffer[t-1]>=0){e=!0;break}if(e)for(;r>0&&this.buffer[r-2]>n;)this.buffer[r]=this.buffer[r-4],this.buffer[r+1]=this.buffer[r-3],this.buffer[r+2]=this.buffer[r-2],this.buffer[r+3]=this.buffer[r-1],r-=4,i>4&&(i-=4)}this.buffer[r]=e,this.buffer[r+1]=t,this.buffer[r+2]=n,this.buffer[r+3]=i}else this.buffer.push(e,t,n,i)}shift(e,t,n,i){if(131072&e)this.pushState(65535&e,this.pos);else if((262144&e)==0){let{parser:r}=this.p;this.pos=i;let o=r.stateFlag(e,1);!o&&(i>n||t<=r.maxNode)&&(this.reducePos=i),this.pushState(e,o?n:Math.min(n,this.reducePos)),this.shiftContext(t,n),t<=r.maxNode&&this.buffer.push(t,n,i,4)}else this.pos=i,this.shiftContext(t,n),t<=this.p.parser.maxNode&&this.buffer.push(t,n,i,4)}apply(e,t,n,i){65536&e?this.reduce(e):this.shift(e,t,n,i)}useNode(e,t){let n=this.p.reused.length-1;(n<0||this.p.reused[n]!=e)&&(this.p.reused.push(e),n++);let i=this.pos;this.reducePos=this.pos=i+e.length,this.pushState(t,i),this.buffer.push(n,i,this.reducePos,-1),this.curContext&&this.updateContext(this.curContext.tracker.reuse(this.curContext.context,e,this,this.p.stream.reset(this.pos-e.length)))}split(){let e=this,t=e.buffer.length;for(t&&0==e.buffer[t-4]&&(t-=4);t>0&&e.buffer[t-2]>e.reducePos;)t-=4;let n=e.buffer.slice(t),i=e.bufferBase+t;for(;e&&i==e.bufferBase;)e=e.parent;return new o(this.p,this.stack.slice(),this.state,this.reducePos,this.pos,this.score,n,i,this.curContext,this.lookAhead,e)}recoverByDelete(e,t){let n=e<=this.p.parser.maxNode;n&&this.storeNode(e,this.pos,t,4),this.storeNode(0,this.pos,t,n?8:4),this.pos=this.reducePos=t,this.score-=190}canShift(e){for(let t=new a(this);;){let n=this.p.parser.stateSlot(t.state,4)||this.p.parser.hasAction(t.state,e);if(0==n)return!1;if((65536&n)==0)return!0;t.reduce(n)}}recoverByInsert(e){if(this.stack.length>=300)return[];let t=this.p.parser.nextStates(this.state);if(t.length>8||this.stack.length>=120){let n=[];for(let i=0,r;i<t.length;i+=2)(r=t[i+1])!=this.state&&this.p.parser.hasAction(r,e)&&n.push(t[i],r);if(this.stack.length<120)for(let e=0;n.length<8&&e<t.length;e+=2){let i=t[e+1];n.some((e,t)=>1&t&&e==i)||n.push(t[e],i)}t=n}let n=[];for(let e=0;e<t.length&&n.length<4;e+=2){let i=t[e+1];if(i==this.state)continue;let r=this.split();r.pushState(i,this.pos),r.storeNode(0,r.pos,r.pos,4,!0),r.shiftContext(t[e],this.pos),r.reducePos=this.pos,r.score-=200,n.push(r)}return n}forceReduce(){let{parser:e}=this.p,t=e.stateSlot(this.state,5);if((65536&t)==0)return!1;if(!e.validAction(this.state,t)){let n=t>>19,i=65535&t,r=this.stack.length-3*n;if(r<0||0>e.getGoto(this.stack[r],i,!1)){let e=this.findForcedReduction();if(null==e)return!1;t=e}this.storeNode(0,this.pos,this.pos,4,!0),this.score-=100}return this.reducePos=this.pos,this.reduce(t),!0}findForcedReduction(){let{parser:e}=this.p,t=[],n=(i,r)=>{if(!t.includes(i))return t.push(i),e.allActions(i,t=>{if(393216&t);else if(65536&t){let n=(t>>19)-r;if(n>1){let i=65535&t,r=this.stack.length-3*n;if(r>=0&&e.getGoto(this.stack[r],i,!1)>=0)return n<<19|65536|i}}else{let e=n(t,r+1);if(null!=e)return e}})};return n(this.state,0)}forceAll(){for(;!this.p.parser.stateFlag(this.state,2);)if(!this.forceReduce()){this.storeNode(0,this.pos,this.pos,4,!0);break}return this}get deadEnd(){if(3!=this.stack.length)return!1;let{parser:e}=this.p;return 65535==e.data[e.stateSlot(this.state,1)]&&!e.stateSlot(this.state,4)}restart(){this.storeNode(0,this.pos,this.pos,4,!0),this.state=this.stack[0],this.stack.length=0}sameState(e){if(this.state!=e.state||this.stack.length!=e.stack.length)return!1;for(let t=0;t<this.stack.length;t+=3)if(this.stack[t]!=e.stack[t])return!1;return!0}get parser(){return this.p.parser}dialectEnabled(e){return this.p.parser.dialect.flags[e]}shiftContext(e,t){this.curContext&&this.updateContext(this.curContext.tracker.shift(this.curContext.context,e,this,this.p.stream.reset(t)))}reduceContext(e,t){this.curContext&&this.updateContext(this.curContext.tracker.reduce(this.curContext.context,e,this,this.p.stream.reset(t)))}emitContext(){let e=this.buffer.length-1;(e<0||-3!=this.buffer[e])&&this.buffer.push(this.curContext.hash,this.pos,this.pos,-3)}emitLookAhead(){let e=this.buffer.length-1;(e<0||-4!=this.buffer[e])&&this.buffer.push(this.lookAhead,this.pos,this.pos,-4)}updateContext(e){if(e!=this.curContext.context){let t=new s(this.curContext.tracker,e);t.hash!=this.curContext.hash&&this.emitContext(),this.curContext=t}}setLookAhead(e){return!(e<=this.lookAhead)&&(this.emitLookAhead(),this.lookAhead=e,!0)}close(){this.curContext&&this.curContext.tracker.strict&&this.emitContext(),this.lookAhead>0&&this.emitLookAhead()}}class s{constructor(e,t){this.tracker=e,this.context=t,this.hash=e.strict?e.hash(t):0}}class a{constructor(e){this.start=e,this.state=e.state,this.stack=e.stack,this.base=this.stack.length}reduce(e){let t=e>>19;0==t?(this.stack==this.start.stack&&(this.stack=this.stack.slice()),this.stack.push(this.state,0,0),this.base+=3):this.base-=(t-1)*3;let n=this.start.p.parser.getGoto(this.stack[this.base-3],65535&e,!0);this.state=n}}class l{constructor(e,t,n){this.stack=e,this.pos=t,this.index=n,this.buffer=e.buffer,0==this.index&&this.maybeNext()}static create(e,t=e.bufferBase+e.buffer.length){return new l(e,t,t-e.bufferBase)}maybeNext(){let e=this.stack.parent;null!=e&&(this.index=this.stack.bufferBase-e.bufferBase,this.stack=e,this.buffer=e.buffer)}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}next(){this.index-=4,this.pos-=4,0==this.index&&this.maybeNext()}fork(){return new l(this.stack,this.pos,this.index)}}function c(e,t=Uint16Array){if("string"!=typeof e)return e;let n=null;for(let i=0,r=0;i<e.length;){let o=0;for(;;){let t=e.charCodeAt(i++),n=!1;if(126==t){o=65535;break}t>=92&&t--,t>=34&&t--;let r=t-32;if(r>=46&&(r-=46,n=!0),o+=r,n)break;o*=46}n?n[r++]=o:n=new t(o)}return n}class h{constructor(){this.start=-1,this.value=-1,this.end=-1,this.extended=-1,this.lookAhead=0,this.mask=0,this.context=0}}let u=new h;class d{constructor(e,t){this.input=e,this.ranges=t,this.chunk="",this.chunkOff=0,this.chunk2="",this.chunk2Pos=0,this.next=-1,this.token=u,this.rangeIndex=0,this.pos=this.chunkPos=t[0].from,this.range=t[0],this.end=t[t.length-1].to,this.readNext()}resolveOffset(e,t){let n=this.range,i=this.rangeIndex,r=this.pos+e;for(;r<n.from;){if(!i)return null;let e=this.ranges[--i];r-=n.from-e.to,n=e}for(;t<0?r>n.to:r>=n.to;){if(i==this.ranges.length-1)return null;let e=this.ranges[++i];r+=e.from-n.to,n=e}return r}clipPos(e){if(e>=this.range.from&&e<this.range.to)return e;for(let t of this.ranges)if(t.to>e)return Math.max(e,t.from);return this.end}peek(e){let t=this.chunkOff+e,n,i;if(t>=0&&t<this.chunk.length)n=this.pos+e,i=this.chunk.charCodeAt(t);else{let t=this.resolveOffset(e,1);if(null==t)return -1;if((n=t)>=this.chunk2Pos&&n<this.chunk2Pos+this.chunk2.length)i=this.chunk2.charCodeAt(n-this.chunk2Pos);else{let e=this.rangeIndex,t=this.range;for(;t.to<=n;)t=this.ranges[++e];this.chunk2=this.input.chunk(this.chunk2Pos=n),n+this.chunk2.length>t.to&&(this.chunk2=this.chunk2.slice(0,t.to-n)),i=this.chunk2.charCodeAt(0)}}return n>=this.token.lookAhead&&(this.token.lookAhead=n+1),i}acceptToken(e,t=0){let n=t?this.resolveOffset(t,-1):this.pos;if(null==n||n<this.token.start)throw RangeError("Token end out of bounds");this.token.value=e,this.token.end=n}acceptTokenTo(e,t){this.token.value=e,this.token.end=t}getChunk(){if(this.pos>=this.chunk2Pos&&this.pos<this.chunk2Pos+this.chunk2.length){let{chunk:e,chunkPos:t}=this;this.chunk=this.chunk2,this.chunkPos=this.chunk2Pos,this.chunk2=e,this.chunk2Pos=t,this.chunkOff=this.pos-this.chunkPos}else{this.chunk2=this.chunk,this.chunk2Pos=this.chunkPos;let e=this.input.chunk(this.pos),t=this.pos+e.length;this.chunk=t>this.range.to?e.slice(0,this.range.to-this.pos):e,this.chunkPos=this.pos,this.chunkOff=0}}readNext(){return this.chunkOff>=this.chunk.length&&(this.getChunk(),this.chunkOff==this.chunk.length)?this.next=-1:this.next=this.chunk.charCodeAt(this.chunkOff)}advance(e=1){for(this.chunkOff+=e;this.pos+e>=this.range.to;){if(this.rangeIndex==this.ranges.length-1)return this.setDone();e-=this.range.to-this.pos,this.range=this.ranges[++this.rangeIndex],this.pos=this.range.from}return this.pos+=e,this.pos>=this.token.lookAhead&&(this.token.lookAhead=this.pos+1),this.readNext()}setDone(){return this.pos=this.chunkPos=this.end,this.range=this.ranges[this.rangeIndex=this.ranges.length-1],this.chunk="",this.next=-1}reset(e,t){if(t?(this.token=t,t.start=e,t.lookAhead=e+1,t.value=t.extended=-1):this.token=u,this.pos!=e){if(this.pos=e,e==this.end)return this.setDone(),this;for(;e<this.range.from;)this.range=this.ranges[--this.rangeIndex];for(;e>=this.range.to;)this.range=this.ranges[++this.rangeIndex];e>=this.chunkPos&&e<this.chunkPos+this.chunk.length?this.chunkOff=e-this.chunkPos:(this.chunk="",this.chunkOff=0),this.readNext()}return this}read(e,t){if(e>=this.chunkPos&&t<=this.chunkPos+this.chunk.length)return this.chunk.slice(e-this.chunkPos,t-this.chunkPos);if(e>=this.chunk2Pos&&t<=this.chunk2Pos+this.chunk2.length)return this.chunk2.slice(e-this.chunk2Pos,t-this.chunk2Pos);if(e>=this.range.from&&t<=this.range.to)return this.input.read(e,t);let n="";for(let i of this.ranges){if(i.from>=t)break;i.to>e&&(n+=this.input.read(Math.max(i.from,e),Math.min(i.to,t)))}return n}}class f{constructor(e,t){this.data=e,this.id=t}token(e,t){let{parser:n}=t.p;m(this.data,e,t,this.id,n.data,n.tokenPrecTable)}}f.prototype.contextual=f.prototype.fallback=f.prototype.extend=!1;class p{constructor(e,t,n){this.precTable=t,this.elseToken=n,this.data="string"==typeof e?c(e):e}token(e,t){let n=e.pos,i=0;for(;;){let n=e.next<0,r=e.resolveOffset(1,1);if(m(this.data,e,t,0,this.data,this.precTable),e.token.value>-1)break;if(null==this.elseToken)return;if(!n&&i++,null==r)break;e.reset(r,e.token)}i&&(e.reset(n,e.token),e.acceptToken(this.elseToken,i))}}function m(e,t,n,i,r,o){let s=0,a=1<<i,{dialect:l}=n.p.parser;e:for(;(a&e[s])!=0;){let n=e[s+1];for(let i=s+3;i<n;i+=2)if((e[i+1]&a)>0){let n=e[i];if(l.allows(n)&&(-1==t.token.value||t.token.value==n||function(e,t,n,i){let r=g(n,i,t);return r<0||g(n,i,e)<r}(n,t.token.value,r,o))){t.acceptToken(n);break}}let i=t.next,c=0,h=e[s+2];if(t.next<0&&h>c&&65535==e[n+3*h-3]){s=e[n+3*h-1];continue}for(;c<h;){let r=c+h>>1,o=n+r+(r<<1),a=e[o],l=e[o+1]||65536;if(i<a)h=r;else if(i>=l)c=r+1;else{s=e[o+2],t.advance();continue e}}break}}function g(e,t,n){for(let i=t,r;65535!=(r=e[i]);i++)if(r==n)return i-t;return -1}p.prototype.contextual=f.prototype.fallback=f.prototype.extend=!1;let v=void 0!==r&&r.env&&/\bparse\b/.test(r.env.LOG),b=null;function y(e,t,n){let r=e.cursor(i.vj.IncludeAnonymous);for(r.moveTo(t);;)if(!(n<0?r.childBefore(t):r.childAfter(t)))for(;;){if((n<0?r.to<t:r.from>t)&&!r.type.isError)return n<0?Math.max(0,Math.min(r.to-1,t-25)):Math.min(e.length,Math.max(r.from+1,t+25));if(n<0?r.prevSibling():r.nextSibling())break;if(!r.parent())return n<0?0:e.length}}class x{constructor(e,t){this.fragments=e,this.nodeSet=t,this.i=0,this.fragment=null,this.safeFrom=-1,this.safeTo=-1,this.trees=[],this.start=[],this.index=[],this.nextFragment()}nextFragment(){let e=this.fragment=this.i==this.fragments.length?null:this.fragments[this.i++];if(e){for(this.safeFrom=e.openStart?y(e.tree,e.from+e.offset,1)-e.offset:e.from,this.safeTo=e.openEnd?y(e.tree,e.to+e.offset,-1)-e.offset:e.to;this.trees.length;)this.trees.pop(),this.start.pop(),this.index.pop();this.trees.push(e.tree),this.start.push(-e.offset),this.index.push(0),this.nextStart=this.safeFrom}else this.nextStart=1e9}nodeAt(e){if(e<this.nextStart)return null;for(;this.fragment&&this.safeTo<=e;)this.nextFragment();if(!this.fragment)return null;for(;;){let t=this.trees.length-1;if(t<0)return this.nextFragment(),null;let n=this.trees[t],r=this.index[t];if(r==n.children.length){this.trees.pop(),this.start.pop(),this.index.pop();continue}let o=n.children[r],s=this.start[t]+n.positions[r];if(s>e)return this.nextStart=s,null;if(o instanceof i.mp){if(s==e){if(s<this.safeFrom)return null;let e=s+o.length;if(e<=this.safeTo){let t=o.prop(i.md.lookAhead);if(!t||e+t<this.fragment.to)return o}}this.index[t]++,s+o.length>=Math.max(this.safeFrom,e)&&(this.trees.push(o),this.start.push(s),this.index.push(0))}else this.index[t]++,this.nextStart=s+o.length}}}class w{constructor(e,t){this.stream=t,this.tokens=[],this.mainToken=null,this.actions=[],this.tokens=e.tokenizers.map(e=>new h)}getActions(e){let t=0,n=null,{parser:i}=e.p,{tokenizers:r}=i,o=i.stateSlot(e.state,3),s=e.curContext?e.curContext.hash:0,a=0;for(let i=0;i<r.length;i++){if((1<<i&o)==0)continue;let l=r[i],c=this.tokens[i];if((!n||l.fallback)&&((l.contextual||c.start!=e.pos||c.mask!=o||c.context!=s)&&(this.updateCachedToken(c,l,e),c.mask=o,c.context=s),c.lookAhead>c.end+25&&(a=Math.max(c.lookAhead,a)),0!=c.value)){let i=t;if(c.extended>-1&&(t=this.addActions(e,c.extended,c.end,t)),t=this.addActions(e,c.value,c.end,t),!l.extend&&(n=c,t>i))break}}for(;this.actions.length>t;)this.actions.pop();return a&&e.setLookAhead(a),n||e.pos!=this.stream.end||((n=new h).value=e.p.parser.eofTerm,n.start=n.end=e.pos,t=this.addActions(e,n.value,n.end,t)),this.mainToken=n,this.actions}getMainToken(e){if(this.mainToken)return this.mainToken;let t=new h,{pos:n,p:i}=e;return t.start=n,t.end=Math.min(n+1,i.stream.end),t.value=n==i.stream.end?i.parser.eofTerm:0,t}updateCachedToken(e,t,n){let i=this.stream.clipPos(n.pos);if(t.token(this.stream.reset(i,e),n),e.value>-1){let{parser:t}=n.p;for(let i=0;i<t.specialized.length;i++)if(t.specialized[i]==e.value){let r=t.specializers[i](this.stream.read(e.start,e.end),n);if(r>=0&&n.p.parser.dialect.allows(r>>1)){(1&r)==0?e.value=r>>1:e.extended=r>>1;break}}}else e.value=0,e.end=this.stream.clipPos(i+1)}putAction(e,t,n,i){for(let t=0;t<i;t+=3)if(this.actions[t]==e)return i;return this.actions[i++]=e,this.actions[i++]=t,this.actions[i++]=n,i}addActions(e,t,n,i){let{state:r}=e,{parser:o}=e.p,{data:s}=o;for(let e=0;e<2;e++)for(let a=o.stateSlot(r,e?2:1);;a+=3){if(65535==s[a]){if(1==s[a+1])a=S(s,a+2);else{0==i&&2==s[a+1]&&(i=this.putAction(S(s,a+2),t,n,i));break}}s[a]==t&&(i=this.putAction(S(s,a+1),t,n,i))}return i}}class k{constructor(e,t,n,i){this.parser=e,this.input=t,this.ranges=i,this.recovering=0,this.nextStackID=9812,this.minStackPos=0,this.reused=[],this.stoppedAt=null,this.lastBigReductionStart=-1,this.lastBigReductionSize=0,this.bigReductionCount=0,this.stream=new d(t,i),this.tokens=new w(e,this.stream),this.topTerm=e.top[1];let{from:r}=i[0];this.stacks=[o.start(this,e.top[0],r)],this.fragments=n.length&&this.stream.end-r>4*e.bufferLength?new x(n,e.nodeSet):null}get parsedPos(){return this.minStackPos}advance(){let e,t,n=this.stacks,i=this.minStackPos,r=this.stacks=[];if(this.bigReductionCount>300&&1==n.length){let[e]=n;for(;e.forceReduce()&&e.stack.length&&e.stack[e.stack.length-2]>=this.lastBigReductionStart;);this.bigReductionCount=this.lastBigReductionSize=0}for(let o=0;o<n.length;o++){let s=n[o];for(;;){if(this.tokens.mainToken=null,s.pos>i)r.push(s);else{if(this.advanceStack(s,r,n))continue;e||(e=[],t=[]),e.push(s);let i=this.tokens.getMainToken(s);t.push(i.value,i.end)}break}}if(!r.length){let t=e&&function(e){let t=null;for(let n of e){let e=n.p.stoppedAt;(n.pos==n.p.stream.end||null!=e&&n.pos>e)&&n.p.parser.stateFlag(n.state,2)&&(!t||t.score<n.score)&&(t=n)}return t}(e);if(t)return v&&console.log("Finish with "+this.stackID(t)),this.stackToTree(t);if(this.parser.strict)throw v&&e&&console.log("Stuck with token "+(this.tokens.mainToken?this.parser.getName(this.tokens.mainToken.value):"none")),SyntaxError("No parse at "+i);this.recovering||(this.recovering=5)}if(this.recovering&&e){let n=null!=this.stoppedAt&&e[0].pos>this.stoppedAt?e[0]:this.runRecovery(e,t,r);if(n)return v&&console.log("Force-finish "+this.stackID(n)),this.stackToTree(n.forceAll())}if(this.recovering){let e=1==this.recovering?1:3*this.recovering;if(r.length>e)for(r.sort((e,t)=>t.score-e.score);r.length>e;)r.pop();r.some(e=>e.reducePos>i)&&this.recovering--}else if(r.length>1){t:for(let e=0;e<r.length-1;e++){let t=r[e];for(let n=e+1;n<r.length;n++){let i=r[n];if(t.sameState(i)||t.buffer.length>500&&i.buffer.length>500){if((t.score-i.score||t.buffer.length-i.buffer.length)>0)r.splice(n--,1);else{r.splice(e--,1);continue t}}}}r.length>12&&(r.sort((e,t)=>t.score-e.score),r.splice(12,r.length-12))}this.minStackPos=r[0].pos;for(let e=1;e<r.length;e++)r[e].pos<this.minStackPos&&(this.minStackPos=r[e].pos);return null}stopAt(e){if(null!=this.stoppedAt&&this.stoppedAt<e)throw RangeError("Can't move stoppedAt forward");this.stoppedAt=e}advanceStack(e,t,n){let r=e.pos,{parser:o}=this,s=v?this.stackID(e)+" -> ":"";if(null!=this.stoppedAt&&r>this.stoppedAt)return e.forceReduce()?e:null;if(this.fragments){let t=e.curContext&&e.curContext.tracker.strict,n=t?e.curContext.hash:0;for(let a=this.fragments.nodeAt(r);a;){let r=this.parser.nodeSet.types[a.type.id]==a.type?o.getGoto(e.state,a.type.id):-1;if(r>-1&&a.length&&(!t||(a.prop(i.md.contextHash)||0)==n))return e.useNode(a,r),v&&console.log(s+this.stackID(e)+` (via reuse of ${o.getName(a.type.id)})`),!0;if(!(a instanceof i.mp)||0==a.children.length||a.positions[0]>0)break;let l=a.children[0];if(l instanceof i.mp&&0==a.positions[0])a=l;else break}}let a=o.stateSlot(e.state,4);if(a>0)return e.reduce(a),v&&console.log(s+this.stackID(e)+` (via always-reduce ${o.getName(65535&a)})`),!0;if(e.stack.length>=8400)for(;e.stack.length>6e3&&e.forceReduce(););let l=this.tokens.getActions(e);for(let i=0;i<l.length;){let a=l[i++],c=l[i++],h=l[i++],u=i==l.length||!n,d=u?e:e.split(),f=this.tokens.mainToken;if(d.apply(a,c,f?f.start:d.pos,h),v&&console.log(s+this.stackID(d)+` (via ${(65536&a)==0?"shift":`reduce of ${o.getName(65535&a)}`} for ${o.getName(c)} @ ${r}${d==e?"":", split"})`),u)return!0;d.pos>r?t.push(d):n.push(d)}return!1}advanceFully(e,t){let n=e.pos;for(;;){if(!this.advanceStack(e,null,null))return!1;if(e.pos>n)return _(e,t),!0}}runRecovery(e,t,n){let i=null,r=!1;for(let o=0;o<e.length;o++){let s=e[o],a=t[o<<1],l=t[(o<<1)+1],c=v?this.stackID(s)+" -> ":"";if(s.deadEnd&&(r||(r=!0,s.restart(),v&&console.log(c+this.stackID(s)+" (restarted)"),this.advanceFully(s,n))))continue;let h=s.split(),u=c;for(let e=0;e<10&&h.forceReduce()&&(v&&console.log(u+this.stackID(h)+" (via force-reduce)"),!this.advanceFully(h,n));e++)v&&(u=this.stackID(h)+" -> ");for(let e of s.recoverByInsert(a))v&&console.log(c+this.stackID(e)+" (via recover-insert)"),this.advanceFully(e,n);this.stream.end>s.pos?(l==s.pos&&(l++,a=0),s.recoverByDelete(a,l),v&&console.log(c+this.stackID(s)+` (via recover-delete ${this.parser.getName(a)})`),_(s,n)):(!i||i.score<h.score)&&(i=h)}return i}stackToTree(e){return e.close(),i.mp.build({buffer:l.create(e),nodeSet:this.parser.nodeSet,topID:this.topTerm,maxBufferLength:this.parser.bufferLength,reused:this.reused,start:this.ranges[0].from,length:e.pos-this.ranges[0].from,minRepeatType:this.parser.minRepeatTerm})}stackID(e){let t=(b||(b=new WeakMap)).get(e);return t||b.set(e,t=String.fromCodePoint(this.nextStackID++)),t+e}}function _(e,t){for(let n=0;n<t.length;n++){let i=t[n];if(i.pos==e.pos&&i.sameState(e)){t[n].score<e.score&&(t[n]=e);return}}t.push(e)}class z{constructor(e,t,n){this.source=e,this.flags=t,this.disabled=n}allows(e){return!this.disabled||0==this.disabled[e]}}class M extends i._b{constructor(e){if(super(),this.wrappers=[],14!=e.version)throw RangeError(`Parser version (${e.version}) doesn't match runtime version (14)`);let t=e.nodeNames.split(" ");this.minRepeatTerm=t.length;for(let n=0;n<e.repeatNodeCount;n++)t.push("");let n=Object.keys(e.topRules).map(t=>e.topRules[t][1]),r=[];for(let e=0;e<t.length;e++)r.push([]);function o(e,t,n){r[e].push([t,t.deserialize(String(n))])}if(e.nodeProps)for(let t of e.nodeProps){let e=t[0];"string"==typeof e&&(e=i.md[e]);for(let n=1;n<t.length;){let i=t[n++];if(i>=0)o(i,e,t[n++]);else{let r=t[n+-i];for(let s=-i;s>0;s--)o(t[n++],e,r);n++}}}this.nodeSet=new i.Lj(t.map((t,o)=>i.Jq.define({name:o>=this.minRepeatTerm?void 0:t,id:o,props:r[o],top:n.indexOf(o)>-1,error:0==o,skipped:e.skippedNodes&&e.skippedNodes.indexOf(o)>-1}))),e.propSources&&(this.nodeSet=this.nodeSet.extend(...e.propSources)),this.strict=!1,this.bufferLength=i.L3;let s=c(e.tokenData);this.context=e.context,this.specializerSpecs=e.specialized||[],this.specialized=new Uint16Array(this.specializerSpecs.length);for(let e=0;e<this.specializerSpecs.length;e++)this.specialized[e]=this.specializerSpecs[e].term;this.specializers=this.specializerSpecs.map(C),this.states=c(e.states,Uint32Array),this.data=c(e.stateData),this.goto=c(e.goto),this.maxTerm=e.maxTerm,this.tokenizers=e.tokenizers.map(e=>"number"==typeof e?new f(s,e):e),this.topRules=e.topRules,this.dialects=e.dialects||{},this.dynamicPrecedences=e.dynamicPrecedences||null,this.tokenPrecTable=e.tokenPrec,this.termNames=e.termNames||null,this.maxNode=this.nodeSet.types.length-1,this.dialect=this.parseDialect(),this.top=this.topRules[Object.keys(this.topRules)[0]]}createParse(e,t,n){let i=new k(this,e,t,n);for(let r of this.wrappers)i=r(i,e,t,n);return i}getGoto(e,t,n=!1){let i=this.goto;if(t>=i[0])return -1;for(let r=i[t+1];;){let t=i[r++],o=1&t,s=i[r++];if(o&&n)return s;for(let n=r+(t>>1);r<n;r++)if(i[r]==e)return s;if(o)return -1}}hasAction(e,t){let n=this.data;for(let i=0;i<2;i++)for(let r=this.stateSlot(e,i?2:1),o;;r+=3){if(65535==(o=n[r])){if(1==n[r+1])o=n[r=S(n,r+2)];else if(2==n[r+1])return S(n,r+2);else break}if(o==t||0==o)return S(n,r+1)}return 0}stateSlot(e,t){return this.states[6*e+t]}stateFlag(e,t){return(this.stateSlot(e,0)&t)>0}validAction(e,t){return!!this.allActions(e,e=>e==t||null)}allActions(e,t){let n=this.stateSlot(e,4),i=n?t(n):void 0;for(let n=this.stateSlot(e,1);null==i;n+=3){if(65535==this.data[n]){if(1==this.data[n+1])n=S(this.data,n+2);else break}i=t(S(this.data,n+1))}return i}nextStates(e){let t=[];for(let n=this.stateSlot(e,1);;n+=3){if(65535==this.data[n]){if(1==this.data[n+1])n=S(this.data,n+2);else break}if((1&this.data[n+2])==0){let e=this.data[n+1];t.some((t,n)=>1&n&&t==e)||t.push(this.data[n],e)}}return t}configure(e){let t=Object.assign(Object.create(M.prototype),this);if(e.props&&(t.nodeSet=this.nodeSet.extend(...e.props)),e.top){let n=this.topRules[e.top];if(!n)throw RangeError(`Invalid top rule name ${e.top}`);t.top=n}return e.tokenizers&&(t.tokenizers=this.tokenizers.map(t=>{let n=e.tokenizers.find(e=>e.from==t);return n?n.to:t})),e.specializers&&(t.specializers=this.specializers.slice(),t.specializerSpecs=this.specializerSpecs.map((n,i)=>{let r=e.specializers.find(e=>e.from==n.external);if(!r)return n;let o=Object.assign(Object.assign({},n),{external:r.to});return t.specializers[i]=C(o),o})),e.contextTracker&&(t.context=e.contextTracker),e.dialect&&(t.dialect=this.parseDialect(e.dialect)),null!=e.strict&&(t.strict=e.strict),e.wrap&&(t.wrappers=t.wrappers.concat(e.wrap)),null!=e.bufferLength&&(t.bufferLength=e.bufferLength),t}hasWrappers(){return this.wrappers.length>0}getName(e){return this.termNames?this.termNames[e]:String(e<=this.maxNode&&this.nodeSet.types[e].name||e)}get eofTerm(){return this.maxNode+1}get topNode(){return this.nodeSet.types[this.top[1]]}dynamicPrecedence(e){let t=this.dynamicPrecedences;return null==t?0:t[e]||0}parseDialect(e){let t=Object.keys(this.dialects),n=t.map(()=>!1);if(e)for(let i of e.split(" ")){let e=t.indexOf(i);e>=0&&(n[e]=!0)}let i=null;for(let e=0;e<t.length;e++)if(!n[e])for(let n=this.dialects[t[e]],r;65535!=(r=this.data[n++]);)(i||(i=new Uint8Array(this.maxTerm+1)))[r]=1;return new z(e,n,i)}static deserialize(e){return new M(e)}}function S(e,t){return e[t]|e[t+1]<<16}function C(e){if(e.external){let t=e.extend?1:0;return(n,i)=>e.external(n,i)<<1|t}return e.get}var T=n(12981);let E=(0,T.Gv)({String:T.pJ.string,Number:T.pJ.number,"True False":T.pJ.bool,PropertyName:T.pJ.propertyName,Null:T.pJ.null,", :":T.pJ.separator,"[ ]":T.pJ.squareBracket,"{ }":T.pJ.brace}),A=M.deserialize({version:14,states:"$bOVQPOOOOQO'#Cb'#CbOnQPO'#CeOvQPO'#ClOOQO'#Cr'#CrQOQPOOOOQO'#Cg'#CgO}QPO'#CfO!SQPO'#CtOOQO,59P,59PO![QPO,59PO!aQPO'#CuOOQO,59W,59WO!iQPO,59WOVQPO,59QOqQPO'#CmO!nQPO,59`OOQO1G.k1G.kOVQPO'#CnO!vQPO,59aOOQO1G.r1G.rOOQO1G.l1G.lOOQO,59X,59XOOQO-E6k-E6kOOQO,59Y,59YOOQO-E6l-E6l",stateData:"#O~OeOS~OQSORSOSSOTSOWQO_ROgPO~OVXOgUO~O^[O~PVO[^O~O]_OVhX~OVaO~O]bO^iX~O^dO~O]_OVha~O]bO^ia~O",goto:"!kjPPPPPPkPPkqwPPPPk{!RPPP!XP!e!hXSOR^bQWQRf_TVQ_Q`WRg`QcZRicQTOQZRQe^RhbRYQR]R",nodeNames:"⚠ JsonText True False Null Number String } { Object Property PropertyName : , ] [ Array",maxTerm:25,nodeProps:[["isolate",-2,6,11,""],["openedBy",7,"{",14,"["],["closedBy",8,"}",15,"]"]],propSources:[E],skippedNodes:[0],repeatNodeCount:2,tokenData:"(|~RaXY!WYZ!W]^!Wpq!Wrs!]|}$u}!O$z!Q!R%T!R![&c![!]&t!}#O&y#P#Q'O#Y#Z'T#b#c'r#h#i(Z#o#p(r#q#r(w~!]Oe~~!`Wpq!]qr!]rs!xs#O!]#O#P!}#P;'S!];'S;=`$o<%lO!]~!}Og~~#QXrs!]!P!Q!]#O#P!]#U#V!]#Y#Z!]#b#c!]#f#g!]#h#i!]#i#j#m~#pR!Q![#y!c!i#y#T#Z#y~#|R!Q![$V!c!i$V#T#Z$V~$YR!Q![$c!c!i$c#T#Z$c~$fR!Q![!]!c!i!]#T#Z!]~$rP;=`<%l!]~$zO]~~$}Q!Q!R%T!R![&c~%YRT~!O!P%c!g!h%w#X#Y%w~%fP!Q![%i~%nRT~!Q![%i!g!h%w#X#Y%w~%zR{|&T}!O&T!Q![&Z~&WP!Q![&Z~&`PT~!Q![&Z~&hST~!O!P%c!Q![&c!g!h%w#X#Y%w~&yO[~~'OO_~~'TO^~~'WP#T#U'Z~'^P#`#a'a~'dP#g#h'g~'jP#X#Y'm~'rOR~~'uP#i#j'x~'{P#`#a(O~(RP#`#a(U~(ZOS~~(^P#f#g(a~(dP#i#j(g~(jP#X#Y(m~(rOQ~~(wOW~~(|OV~",tokenizers:[0],topRules:{JsonText:[0,1]},tokenPrec:0});var O=n(1973);let j=()=>e=>{try{JSON.parse(e.state.doc.toString())}catch(r){var t;let n;if(!(r instanceof SyntaxError))throw r;let i=(t=e.state.doc,(n=r.message.match(/at position (\d+)/))?Math.min(+n[1],t.length):(n=r.message.match(/at line (\d+) column (\d+)/))?Math.min(t.line(+n[1]).from+ +n[2]-1,t.length):0);return[{from:i,message:r.message,severity:"error",to:i}]}return[]},P=O.qp.define({name:"json",parser:A.configure({props:[O.uj.add({Object:(0,O.tC)({except:/^\s*\}/}),Array:(0,O.tC)({except:/^\s*\]/})}),O.x0.add({"Object Array":O.Dv})]}),languageData:{closeBrackets:{brackets:["[","{",'"']},indentOnInput:/^\s*[\}\]]$/}});function I(){return new O.ri(P)}},1973:function(e,t,n){"use strict";n.d(t,{Dv:function(){return H},Gn:function(){return A},K0:function(){return E},Qf:function(){return ea},R_:function(){return ep},SS:function(){return T},Um:function(){return eC},c:function(){return S},e7:function(){return Q},mi:function(){return eo},n$:function(){return e_},nF:function(){return eu},nY:function(){return N},qp:function(){return f},qz:function(){return p},ri:function(){return z},tC:function(){return $},uj:function(){return O},x0:function(){return D},y1:function(){return C}});var i,r=n(98495),o=n(47253),s=n(70584),a=n(12981),l=n(41452);let c=new r.md,h=new r.md;class u{constructor(e,t,n=[],i=""){this.data=e,this.name=i,o.yy.prototype.hasOwnProperty("tree")||Object.defineProperty(o.yy.prototype,"tree",{get(){return p(this)}}),this.parser=t,this.extension=[_.of(this),o.yy.languageData.of((e,t,n)=>{let i=d(e,t,n),r=i.type.prop(c);if(!r)return[];let o=e.facet(r),s=i.type.prop(h);if(s){let r=i.resolve(t-i.from,n);for(let t of s)if(t.test(r,e)){let n=e.facet(t.facet);return"replace"==t.type?n:n.concat(o)}}return o})].concat(n)}isActiveAt(e,t,n=-1){return d(e,t,n).type.prop(c)==this.data}findRegions(e){let t=e.facet(_);if((null==t?void 0:t.data)==this.data)return[{from:0,to:e.doc.length}];if(!t||!t.allowsNesting)return[];let n=[],i=(e,t)=>{if(e.prop(c)==this.data){n.push({from:t,to:t+e.length});return}let o=e.prop(r.md.mounted);if(o){if(o.tree.prop(c)==this.data){if(o.overlay)for(let e of o.overlay)n.push({from:e.from+t,to:e.to+t});else n.push({from:t,to:t+e.length});return}if(o.overlay){let e=n.length;if(i(o.tree,o.overlay[0].from+t),n.length>e)return}}for(let n=0;n<e.children.length;n++){let o=e.children[n];o instanceof r.mp&&i(o,e.positions[n]+t)}};return i(p(e),0),n}get allowsNesting(){return!0}}function d(e,t,n){let i=e.facet(_),o=p(e).topNode;if(!i||i.allowsNesting)for(let e=o;e;e=e.enter(t,n,r.vj.ExcludeBuffers|r.vj.EnterBracketed))e.type.isTop&&(o=e);return o}u.setState=o.Py.define();class f extends u{constructor(e,t,n){super(e,t,[],n),this.parser=t}static define(e){var t;let n=(t=e.languageData,o.r$.define({combine:t?e=>e.concat(t):void 0}));return new f(n,e.parser.configure({props:[c.add(e=>e.isTop?n:void 0)]}),e.name)}configure(e,t){return new f(this.data,this.parser.configure(e),t||this.name)}get allowsNesting(){return this.parser.hasWrappers()}}function p(e){let t=e.field(u.state,!1);return t?t.tree:r.mp.empty}class m{constructor(e){this.doc=e,this.cursorPos=0,this.string="",this.cursor=e.iter()}get length(){return this.doc.length}syncTo(e){return this.string=this.cursor.next(e-this.cursorPos).value,this.cursorPos=e+this.string.length,this.cursorPos-this.string.length}chunk(e){return this.syncTo(e),this.string}get lineChunks(){return!0}read(e,t){let n=this.cursorPos-this.string.length;return e<n||t>=this.cursorPos?this.doc.sliceString(e,t):this.string.slice(e-n,t-n)}}let g=null;class v{constructor(e,t,n=[],i,r,o,s,a){this.parser=e,this.state=t,this.fragments=n,this.tree=i,this.treeLen=r,this.viewport=o,this.skipped=s,this.scheduleOn=a,this.parse=null,this.tempSkipped=[]}static create(e,t,n){return new v(e,t,[],r.mp.empty,0,n,[],null)}startParse(){return this.parser.startParse(new m(this.state.doc),this.fragments)}work(e,t){return(null!=t&&t>=this.state.doc.length&&(t=void 0),this.tree!=r.mp.empty&&this.isDone(null!=t?t:this.state.doc.length))?(this.takeTree(),!0):this.withContext(()=>{var n;if("number"==typeof e){let t=Date.now()+e;e=()=>Date.now()>t}for(this.parse||(this.parse=this.startParse()),null!=t&&(null==this.parse.stoppedAt||this.parse.stoppedAt>t)&&t<this.state.doc.length&&this.parse.stopAt(t);;){let i=this.parse.advance();if(i){if(this.fragments=this.withoutTempSkipped(r.i9.addTree(i,this.fragments,null!=this.parse.stoppedAt)),this.treeLen=null!==(n=this.parse.stoppedAt)&&void 0!==n?n:this.state.doc.length,this.tree=i,this.parse=null,!(this.treeLen<(null!=t?t:this.state.doc.length)))return!0;this.parse=this.startParse()}if(e())return!1}})}takeTree(){let e,t;this.parse&&(e=this.parse.parsedPos)>=this.treeLen&&((null==this.parse.stoppedAt||this.parse.stoppedAt>e)&&this.parse.stopAt(e),this.withContext(()=>{for(;!(t=this.parse.advance()););}),this.treeLen=e,this.tree=t,this.fragments=this.withoutTempSkipped(r.i9.addTree(this.tree,this.fragments,!0)),this.parse=null)}withContext(e){let t=g;g=this;try{return e()}finally{g=t}}withoutTempSkipped(e){for(let t;t=this.tempSkipped.pop();)e=b(e,t.from,t.to);return e}changes(e,t){let{fragments:n,tree:i,treeLen:o,viewport:s,skipped:a}=this;if(this.takeTree(),!e.empty){let t=[];if(e.iterChangedRanges((e,n,i,r)=>t.push({fromA:e,toA:n,fromB:i,toB:r})),n=r.i9.applyChanges(n,t),i=r.mp.empty,o=0,s={from:e.mapPos(s.from,-1),to:e.mapPos(s.to,1)},this.skipped.length)for(let t of(a=[],this.skipped)){let n=e.mapPos(t.from,1),i=e.mapPos(t.to,-1);n<i&&a.push({from:n,to:i})}}return new v(this.parser,t,n,i,o,s,a,this.scheduleOn)}updateViewport(e){if(this.viewport.from==e.from&&this.viewport.to==e.to)return!1;this.viewport=e;let t=this.skipped.length;for(let t=0;t<this.skipped.length;t++){let{from:n,to:i}=this.skipped[t];n<e.to&&i>e.from&&(this.fragments=b(this.fragments,n,i),this.skipped.splice(t--,1))}return!(this.skipped.length>=t)&&(this.reset(),!0)}reset(){this.parse&&(this.takeTree(),this.parse=null)}skipUntilInView(e,t){this.skipped.push({from:e,to:t})}static getSkippingParser(e){return new class extends r._b{createParse(t,n,i){let o=i[0].from,s=i[i.length-1].to;return{parsedPos:o,advance(){let t=g;if(t){for(let e of i)t.tempSkipped.push(e);e&&(t.scheduleOn=t.scheduleOn?Promise.all([t.scheduleOn,e]):e)}return this.parsedPos=s,new r.mp(r.Jq.none,[],[],s-o)},stoppedAt:null,stopAt(){}}}}}isDone(e){e=Math.min(e,this.state.doc.length);let t=this.fragments;return this.treeLen>=e&&t.length&&0==t[0].from&&t[0].to>=e}static get(){return g}}function b(e,t,n){return r.i9.applyChanges(e,[{fromA:t,toA:n,fromB:t,toB:n}])}class y{constructor(e){this.context=e,this.tree=e.tree}apply(e){if(!e.docChanged&&this.tree==this.context.tree)return this;let t=this.context.changes(e.changes,e.state),n=this.context.treeLen==e.startState.doc.length?void 0:Math.max(e.changes.mapPos(this.context.treeLen),t.viewport.to);return t.work(20,n)||t.takeTree(),new y(t)}static init(e){let t=Math.min(3e3,e.doc.length),n=v.create(e.facet(_).parser,e,{from:0,to:t});return n.work(20,t)||n.takeTree(),new y(n)}}u.state=o.QQ.define({create:y.init,update(e,t){for(let e of t.effects)if(e.is(u.setState))return e.value;return t.startState.facet(_)!=t.state.facet(_)?y.init(t.state):e.apply(t)}});let x=e=>{let t=setTimeout(()=>e(),500);return()=>clearTimeout(t)};"undefined"!=typeof requestIdleCallback&&(x=e=>{let t=-1,n=setTimeout(()=>{t=requestIdleCallback(e,{timeout:400})},100);return()=>t<0?clearTimeout(n):cancelIdleCallback(t)});let w="undefined"!=typeof navigator&&(null===(i=navigator.scheduling)||void 0===i?void 0:i.isInputPending)?()=>navigator.scheduling.isInputPending():null,k=s.lg.fromClass(class{constructor(e){this.view=e,this.working=null,this.workScheduled=0,this.chunkEnd=-1,this.chunkBudget=-1,this.work=this.work.bind(this),this.scheduleWork()}update(e){let t=this.view.state.field(u.state).context;(t.updateViewport(e.view.viewport)||this.view.viewport.to>t.treeLen)&&this.scheduleWork(),(e.docChanged||e.selectionSet)&&(this.view.hasFocus&&(this.chunkBudget+=50),this.scheduleWork()),this.checkAsyncSchedule(t)}scheduleWork(){if(this.working)return;let{state:e}=this.view,t=e.field(u.state);t.tree==t.context.tree&&t.context.isDone(e.doc.length)||(this.working=x(this.work))}work(e){this.working=null;let t=Date.now();if(this.chunkEnd<t&&(this.chunkEnd<0||this.view.hasFocus)&&(this.chunkEnd=t+3e4,this.chunkBudget=3e3),this.chunkBudget<=0)return;let{state:n,viewport:{to:i}}=this.view,r=n.field(u.state);if(r.tree==r.context.tree&&r.context.isDone(i+1e5))return;let o=Date.now()+Math.min(this.chunkBudget,100,e&&!w?Math.max(25,e.timeRemaining()-5):1e9),s=r.context.treeLen<i&&n.doc.length>i+1e3,a=r.context.work(()=>w&&w()||Date.now()>o,i+(s?0:1e5));this.chunkBudget-=Date.now()-t,(a||this.chunkBudget<=0)&&(r.context.takeTree(),this.view.dispatch({effects:u.setState.of(new y(r.context))})),this.chunkBudget>0&&!(a&&!s)&&this.scheduleWork(),this.checkAsyncSchedule(r.context)}checkAsyncSchedule(e){e.scheduleOn&&(this.workScheduled++,e.scheduleOn.then(()=>this.scheduleWork()).catch(e=>(0,s.OO)(this.view.state,e)).then(()=>this.workScheduled--),e.scheduleOn=null)}destroy(){this.working&&this.working()}isWorking(){return!!(this.working||this.workScheduled>0)}},{eventHandlers:{focus(){this.scheduleWork()}}}),_=o.r$.define({combine:e=>e.length?e[0]:null,enables:e=>[u.state,k,s.tk.contentAttributes.compute([e],t=>{let n=t.facet(e);return n&&n.name?{"data-language":n.name}:{}})]});class z{constructor(e,t=[]){this.language=e,this.support=t,this.extension=[e,t]}}let M=o.r$.define(),S=o.r$.define({combine:e=>{if(!e.length)return"  ";let t=e[0];if(!t||/\S/.test(t)||Array.from(t).some(e=>e!=t[0]))throw Error("Invalid indent unit: "+JSON.stringify(e[0]));return t}});function C(e){let t=e.facet(S);return 9==t.charCodeAt(0)?e.tabSize*t.length:t.length}function T(e,t){let n="",i=e.tabSize,r=e.facet(S)[0];if("	"==r){for(;t>=i;)n+="	",t-=i;r=" "}for(let e=0;e<t;e++)n+=r;return n}function E(e,t){for(let n of(e instanceof o.yy&&(e=new A(e)),e.state.facet(M))){let i=n(e,t);if(void 0!==i)return i}let n=p(e.state);return n.length>=t?function(e,t,n){let i=t.resolveStack(n),r=t.resolveInner(n,-1).resolve(n,0).enterUnfinishedNodesBefore(n);if(r!=i.node){let e=[];for(let t=r;t&&!(t.from<i.node.from||t.to>i.node.to||t.from==i.node.from&&t.type==i.node.type);t=t.parent)e.push(t);for(let t=e.length-1;t>=0;t--)i={node:e[t],next:i}}return j(i,e,n)}(e,n,t):null}class A{constructor(e,t={}){this.state=e,this.options=t,this.unit=C(e)}lineAt(e,t=1){let n=this.state.doc.lineAt(e),{simulateBreak:i,simulateDoubleBreak:r}=this.options;return null!=i&&i>=n.from&&i<=n.to?r&&i==e?{text:"",from:e}:(t<0?i<e:i<=e)?{text:n.text.slice(i-n.from),from:i}:{text:n.text.slice(0,i-n.from),from:n.from}:n}textAfterPos(e,t=1){if(this.options.simulateDoubleBreak&&e==this.options.simulateBreak)return"";let{text:n,from:i}=this.lineAt(e,t);return n.slice(e-i,Math.min(n.length,e+100-i))}column(e,t=1){let{text:n,from:i}=this.lineAt(e,t),r=this.countColumn(n,e-i),o=this.options.overrideIndentation?this.options.overrideIndentation(i):-1;return o>-1&&(r+=o-this.countColumn(n,n.search(/\S|$/))),r}countColumn(e,t=e.length){return(0,o.IS)(e,this.state.tabSize,t)}lineIndent(e,t=1){let{text:n,from:i}=this.lineAt(e,t),r=this.options.overrideIndentation;if(r){let e=r(i);if(e>-1)return e}return this.countColumn(n,n.search(/\S|$/))}get simulatedBreak(){return this.options.simulateBreak||null}}let O=new r.md;function j(e,t,n){for(let i=e;i;i=i.next){let e=function(e){let t=e.type.prop(O);if(t)return t;let n=e.firstChild,i;if(n&&(i=n.type.prop(r.md.closedBy))){let t=e.lastChild,n=t&&i.indexOf(t.name)>-1;return e=>(function(e,t,n,i,r){let o=e.textAfter,s=o.match(/^\s*/)[0].length,a=i&&o.slice(s,s+i.length)==i||r==e.pos+s,l=t?function(e){let t=e.node,n=t.childAfter(t.from),i=t.lastChild;if(!n)return null;let r=e.options.simulateBreak,o=e.state.doc.lineAt(n.from),s=null==r||r<=o.from?o.to:Math.min(o.to,r);for(let e=n.to;;){let r=t.childAfter(e);if(!r||r==i)return null;if(!r.type.isSkipped){if(r.from>=s)return null;let e=/^ */.exec(o.text.slice(n.to-o.from))[0].length;return{from:n.from,to:n.to+e}}e=r.to}}(e):null;return l?a?e.column(l.from):e.column(l.to):e.baseIndent+(a?0:1*e.unit)})(e,!0,0,void 0,n&&!(e.pos==e.options.simulateBreak&&e.options.simulateDoubleBreak)?t.from:void 0)}return null==e.parent?P:null}(i.node);if(e)return e(I.create(t,n,i))}return 0}function P(){return 0}class I extends A{constructor(e,t,n){super(e.state,e.options),this.base=e,this.pos=t,this.context=n}get node(){return this.context.node}static create(e,t,n){return new I(e,t,n)}get textAfter(){return this.textAfterPos(this.pos)}get baseIndent(){return this.baseIndentFor(this.node)}baseIndentFor(e){let t=this.state.doc.lineAt(e.from);for(;;){let n=e.resolve(t.from);for(;n.parent&&n.parent.from==n.from;)n=n.parent;if(function(e,t){for(let n=t;n;n=n.parent)if(e==n)return!0;return!1}(n,e))break;t=this.state.doc.lineAt(n.from)}return this.lineIndent(t.from)}continue(){return j(this.context.next,this.base,this.pos)}}function $({except:e,units:t=1}={}){return n=>{let i=e&&e.test(n.textAfter);return n.baseIndent+(i?0:t*n.unit)}}function N(){return o.yy.transactionFilter.of(e=>{if(!e.docChanged||!e.isUserEvent("input.type")&&!e.isUserEvent("input.complete"))return e;let t=e.startState.languageDataAt("indentOnInput",e.startState.selection.main.head);if(!t.length)return e;let n=e.newDoc,{head:i}=e.newSelection.main,r=n.lineAt(i);if(i>r.from+200)return e;let o=n.sliceString(r.from,i);if(!t.some(e=>e.test(o)))return e;let{state:s}=e,a=-1,l=[];for(let{head:e}of s.selection.ranges){let t=s.doc.lineAt(e);if(t.from==a)continue;a=t.from;let n=E(s,t.from);if(null==n)continue;let i=/^\s*/.exec(t.text)[0],r=T(s,n);i!=r&&l.push({from:t.from,to:t.from+i.length,insert:r})}return l.length?[e,{changes:l,sequential:!0}]:e})}let L=o.r$.define(),D=new r.md;function H(e){let t=e.firstChild,n=e.lastChild;return t&&t.to<n.from?{from:t.to,to:n.type.isError?e.to:n.from}:null}function R(e,t,n){for(let i of e.facet(L)){let r=i(e,t,n);if(r)return r}return function(e,t,n){let i=p(e);if(i.length<n)return null;let r=i.resolveStack(n,1),o=null;for(let s=r;s;s=s.next){let r=s.node;if(r.to<=n||r.from>n)continue;if(o&&r.from<t)break;let a=r.type.prop(D);if(a&&(r.to<i.length-50||i.length==e.doc.length||!function(e){let t=e.lastChild;return t&&t.to==e.to&&t.type.isError}(r))){let i=a(r,e);i&&i.from<=n&&i.from>=t&&i.to>n&&(o=i)}}return o}(e,t,n)}function B(e,t){let n=t.mapPos(e.from,1),i=t.mapPos(e.to,-1);return n>=i?void 0:{from:n,to:i}}let V=o.Py.define({map:B}),F=o.Py.define({map:B});function U(e){let t=[];for(let{head:n}of e.state.selection.ranges)t.some(e=>e.from<=n&&e.to>=n)||t.push(e.lineBlockAt(n));return t}let W=o.QQ.define({create:()=>s.p.none,update(e,t){t.isUserEvent("delete")&&t.changes.iterChangedRanges((t,n)=>e=q(e,t,n)),e=e.map(t.changes);let n=[];for(let i of t.effects)i.is(V)&&!function(e,t,n){let i=!1;return e.between(t,t,(e,r)=>{e==t&&r==n&&(i=!0)}),i}(e,i.value.from,i.value.to)?n.push(i.value):i.is(F)&&(e=e.update({filter:(e,t)=>i.value.from!=e||i.value.to!=t,filterFrom:i.value.from,filterTo:i.value.to}));if(n.length){let{preparePlaceholder:i}=t.state.facet(G),r=n.map(e=>(i?s.p.replace({widget:new en(i(t.state,e))}):et).range(e.from,e.to));e=e.update({add:r})}return t.selection&&(e=q(e,t.selection.main.head)),e},provide:e=>s.tk.decorations.from(e),toJSON(e,t){let n=[];return e.between(0,t.doc.length,(e,t)=>{n.push(e,t)}),n},fromJSON(e){if(!Array.isArray(e)||e.length%2)throw RangeError("Invalid JSON for fold state");let t=[];for(let n=0;n<e.length;){let i=e[n++],r=e[n++];if("number"!=typeof i||"number"!=typeof r)throw RangeError("Invalid JSON for fold state");t.push(et.range(i,r))}return s.p.set(t,!0)}});function q(e,t,n=t){let i=!1;return e.between(t,n,(e,r)=>{e<n&&r>t&&(i=!0)}),i?e.update({filterFrom:t,filterTo:n,filter:(e,i)=>e>=n||i<=t}):e}function J(e,t,n){var i;let r=null;return null===(i=e.field(W,!1))||void 0===i||i.between(t,n,(e,t)=>{(!r||r.from>e)&&(r={from:e,to:t})}),r}function Z(e,t){return e.field(W,!1)?t:t.concat(o.Py.appendConfig.of(K()))}function Y(e,t,n=!0){let i=e.state.doc.lineAt(t.from).number,r=e.state.doc.lineAt(t.to).number;return s.tk.announce.of(`${e.state.phrase(n?"Folded lines":"Unfolded lines")} ${i} ${e.state.phrase("to")} ${r}.`)}let Q=[{key:"Ctrl-Shift-[",mac:"Cmd-Alt-[",run:e=>{for(let t of U(e)){let n=R(e.state,t.from,t.to);if(n)return e.dispatch({effects:Z(e.state,[V.of(n),Y(e,n)])}),!0}return!1}},{key:"Ctrl-Shift-]",mac:"Cmd-Alt-]",run:e=>{if(!e.state.field(W,!1))return!1;let t=[];for(let n of U(e)){let i=J(e.state,n.from,n.to);i&&t.push(F.of(i),Y(e,i,!1))}return t.length&&e.dispatch({effects:t}),t.length>0}},{key:"Ctrl-Alt-[",run:e=>{let{state:t}=e,n=[];for(let i=0;i<t.doc.length;){let r=e.lineBlockAt(i),o=R(t,r.from,r.to);o&&n.push(V.of(o)),i=(o?e.lineBlockAt(o.to):r).to+1}return n.length&&e.dispatch({effects:Z(e.state,n)}),!!n.length}},{key:"Ctrl-Alt-]",run:e=>{let t=e.state.field(W,!1);if(!t||!t.size)return!1;let n=[];return t.between(0,e.state.doc.length,(e,t)=>{n.push(F.of({from:e,to:t}))}),e.dispatch({effects:n}),!0}}],X={placeholderDOM:null,preparePlaceholder:null,placeholderText:"…"},G=o.r$.define({combine:e=>(0,o.BO)(e,X)});function K(e){let t=[W,es];return e&&t.push(G.of(e)),t}function ee(e,t){let{state:n}=e,i=n.facet(G),r=t=>{let n=e.lineBlockAt(e.posAtDOM(t.target)),i=J(e.state,n.from,n.to);i&&e.dispatch({effects:F.of(i)}),t.preventDefault()};if(i.placeholderDOM)return i.placeholderDOM(e,r,t);let o=document.createElement("span");return o.textContent=i.placeholderText,o.setAttribute("aria-label",n.phrase("folded code")),o.title=n.phrase("unfold"),o.className="cm-foldPlaceholder",o.onclick=r,o}let et=s.p.replace({widget:new class extends s.l9{toDOM(e){return ee(e,null)}}});class en extends s.l9{constructor(e){super(),this.value=e}eq(e){return this.value==e.value}toDOM(e){return ee(e,this.value)}}let ei={openText:"⌄",closedText:"›",markerDOM:null,domEventHandlers:{},foldingChanged:()=>!1};class er extends s.SJ{constructor(e,t){super(),this.config=e,this.open=t}eq(e){return this.config==e.config&&this.open==e.open}toDOM(e){if(this.config.markerDOM)return this.config.markerDOM(this.open);let t=document.createElement("span");return t.textContent=this.open?this.config.openText:this.config.closedText,t.title=e.state.phrase(this.open?"Fold line":"Unfold line"),t}}function eo(e={}){let t={...ei,...e},n=new er(t,!0),i=new er(t,!1),r=s.lg.fromClass(class{constructor(e){this.from=e.viewport.from,this.markers=this.buildMarkers(e)}update(e){(e.docChanged||e.viewportChanged||e.startState.facet(_)!=e.state.facet(_)||e.startState.field(W,!1)!=e.state.field(W,!1)||p(e.startState)!=p(e.state)||t.foldingChanged(e))&&(this.markers=this.buildMarkers(e.view))}buildMarkers(e){let t=new o.f_;for(let r of e.viewportLineBlocks){let o=J(e.state,r.from,r.to)?i:R(e.state,r.from,r.to)?n:null;o&&t.add(r.from,r.from,o)}return t.finish()}}),{domEventHandlers:a}=t;return[r,(0,s.v5)({class:"cm-foldGutter",markers(e){var t;return(null===(t=e.plugin(r))||void 0===t?void 0:t.markers)||o.Xs.empty},initialSpacer:()=>new er(t,!1),domEventHandlers:{...a,click:(e,t,n)=>{if(a.click&&a.click(e,t,n))return!0;let i=J(e.state,t.from,t.to);if(i)return e.dispatch({effects:F.of(i)}),!0;let r=R(e.state,t.from,t.to);return!!r&&(e.dispatch({effects:V.of(r)}),!0)}}}),K()]}let es=s.tk.baseTheme({".cm-foldPlaceholder":{backgroundColor:"#eee",border:"1px solid #ddd",color:"#888",borderRadius:".2em",margin:"0 1px",padding:"0 1px",cursor:"pointer"},".cm-foldGutter span":{padding:"0 1px",cursor:"pointer"}});class ea{constructor(e,t){let n;function i(e){let t=l.V.newName();return(n||(n=Object.create(null)))["."+t]=e,t}this.specs=e;let r="string"==typeof t.all?t.all:t.all?i(t.all):void 0,o=t.scope;this.scope=o instanceof u?e=>e.prop(c)==o.data:o?e=>e==o:void 0,this.style=(0,a.QR)(e.map(e=>({tag:e.tag,class:e.class||i(Object.assign({},e,{tag:null}))})),{all:r}).style,this.module=n?new l.V(n):null,this.themeType=t.themeType}static define(e,t){return new ea(e,t||{})}}let el=o.r$.define(),ec=o.r$.define({combine:e=>e.length?[e[0]]:null});function eh(e){let t=e.facet(el);return t.length?t:e.facet(ec)}function eu(e,t){let n=[ef],i;return e instanceof ea&&(e.module&&n.push(s.tk.styleModule.of(e.module)),i=e.themeType),(null==t?void 0:t.fallback)?n.push(ec.of(e)):i?n.push(el.computeN([s.tk.darkTheme],t=>t.facet(s.tk.darkTheme)==("dark"==i)?[e]:[])):n.push(el.of(e)),n}class ed{constructor(e){this.markCache=Object.create(null),this.tree=p(e.state),this.decorations=this.buildDeco(e,eh(e.state)),this.decoratedTo=e.viewport.to}update(e){let t=p(e.state),n=eh(e.state),i=n!=eh(e.startState),{viewport:r}=e.view,o=e.changes.mapPos(this.decoratedTo,1);t.length<r.to&&!i&&t.type==this.tree.type&&o>=r.to?(this.decorations=this.decorations.map(e.changes),this.decoratedTo=o):(t!=this.tree||e.viewportChanged||i)&&(this.tree=t,this.decorations=this.buildDeco(e.view,n),this.decoratedTo=r.to)}buildDeco(e,t){if(!t||!this.tree.length)return s.p.none;let n=new o.f_;for(let{from:i,to:r}of e.visibleRanges)(0,a.bW)(this.tree,t,(e,t,i)=>{n.add(e,t,this.markCache[i]||(this.markCache[i]=s.p.mark({class:i})))},i,r);return n.finish()}}let ef=o.Wl.high(s.lg.fromClass(ed,{decorations:e=>e.decorations})),ep=ea.define([{tag:a.pJ.meta,color:"#404740"},{tag:a.pJ.link,textDecoration:"underline"},{tag:a.pJ.heading,textDecoration:"underline",fontWeight:"bold"},{tag:a.pJ.emphasis,fontStyle:"italic"},{tag:a.pJ.strong,fontWeight:"bold"},{tag:a.pJ.strikethrough,textDecoration:"line-through"},{tag:a.pJ.keyword,color:"#708"},{tag:[a.pJ.atom,a.pJ.bool,a.pJ.url,a.pJ.contentSeparator,a.pJ.labelName],color:"#219"},{tag:[a.pJ.literal,a.pJ.inserted],color:"#164"},{tag:[a.pJ.string,a.pJ.deleted],color:"#a11"},{tag:[a.pJ.regexp,a.pJ.escape,a.pJ.special(a.pJ.string)],color:"#e40"},{tag:a.pJ.definition(a.pJ.variableName),color:"#00f"},{tag:a.pJ.local(a.pJ.variableName),color:"#30a"},{tag:[a.pJ.typeName,a.pJ.namespace],color:"#085"},{tag:a.pJ.className,color:"#167"},{tag:[a.pJ.special(a.pJ.variableName),a.pJ.macroName],color:"#256"},{tag:a.pJ.definition(a.pJ.propertyName),color:"#00c"},{tag:a.pJ.comment,color:"#940"},{tag:a.pJ.invalid,color:"#f00"}]),em=s.tk.baseTheme({"&.cm-focused .cm-matchingBracket":{backgroundColor:"#328c8252"},"&.cm-focused .cm-nonmatchingBracket":{backgroundColor:"#bb555544"}}),eg="()[]{}",ev=o.r$.define({combine:e=>(0,o.BO)(e,{afterCursor:!0,brackets:eg,maxScanDistance:1e4,renderMatch:ex})}),eb=s.p.mark({class:"cm-matchingBracket"}),ey=s.p.mark({class:"cm-nonmatchingBracket"});function ex(e){let t=[],n=e.matched?eb:ey;return t.push(n.range(e.start.from,e.start.to)),e.end&&t.push(n.range(e.end.from,e.end.to)),t}function ew(e){let t=[],n=e.facet(ev);for(let i of e.selection.ranges){if(!i.empty)continue;let r=eC(e,i.head,-1,n)||i.head>0&&eC(e,i.head-1,1,n)||n.afterCursor&&(eC(e,i.head,1,n)||i.head<e.doc.length&&eC(e,i.head+1,-1,n));r&&(t=t.concat(n.renderMatch(r,e)))}return s.p.set(t,!0)}let ek=[s.lg.fromClass(class{constructor(e){this.paused=!1,this.decorations=ew(e.state)}update(e){(e.docChanged||e.selectionSet||this.paused)&&(e.view.composing?(this.decorations=this.decorations.map(e.changes),this.paused=!0):(this.decorations=ew(e.state),this.paused=!1))}},{decorations:e=>e.decorations}),em];function e_(e={}){return[ev.of(e),ek]}let ez=new r.md;function eM(e,t,n){let i=e.prop(t<0?r.md.openedBy:r.md.closedBy);if(i)return i;if(1==e.name.length){let i=n.indexOf(e.name);if(i>-1&&i%2==(t<0?1:0))return[n[i+t]]}return null}function eS(e){let t=e.type.prop(ez);return t?t(e.node):e}function eC(e,t,n,i={}){let r=i.maxScanDistance||1e4,o=i.brackets||eg,s=p(e),a=s.resolveInner(t,n);for(let e=a;e;e=e.parent){let i=eM(e.type,n,o);if(i&&e.from<e.to){let r=eS(e);if(r&&(n>0?t>=r.from&&t<r.to:t>r.from&&t<=r.to))return function(e,t,n,i,r,o,s){let a=i.parent,l={from:r.from,to:r.to},c=0,h=null==a?void 0:a.cursor();if(h&&(n<0?h.childBefore(i.from):h.childAfter(i.to)))do if(n<0?h.to<=i.from:h.from>=i.to){if(0==c&&o.indexOf(h.type.name)>-1&&h.from<h.to){let e=eS(h);return{start:l,end:e?{from:e.from,to:e.to}:void 0,matched:!0}}if(eM(h.type,n,s))c++;else if(eM(h.type,-n,s)){if(0==c){let e=eS(h);return{start:l,end:e&&e.from<e.to?{from:e.from,to:e.to}:void 0,matched:!1}}c--}}while(n<0?h.prevSibling():h.nextSibling());return{start:l,matched:!1}}(0,0,n,e,r,i,o)}}return function(e,t,n,i,r,o,s){if(n<0?!t:t==e.doc.length)return null;let a=n<0?e.sliceDoc(t-1,t):e.sliceDoc(t,t+1),l=s.indexOf(a);if(l<0||l%2==0!=n>0)return null;let c={from:n<0?t-1:t,to:n>0?t+1:t},h=e.doc.iterRange(t,n>0?e.doc.length:0),u=0;for(let e=0;!h.next().done&&e<=o;){let o=h.value;n<0&&(e+=o.length);let a=t+e*n;for(let e=n>0?0:o.length-1,t=n>0?o.length:-1;e!=t;e+=n){let t=s.indexOf(o[e]);if(!(t<0)&&i.resolveInner(a+e,1).type==r){if(t%2==0==n>0)u++;else{if(1==u)return{start:c,end:{from:a+e,to:a+e+1},matched:t>>1==l>>1};u--}}}n>0&&(e+=o.length)}return h.done?{start:c,matched:!1}:null}(e,t,n,s,a.type,r,o)}let eT=Object.create(null),eE=[r.Jq.none],eA=[],eO=Object.create(null),ej=Object.create(null);for(let[e,t]of[["variable","variableName"],["variable-2","variableName.special"],["string-2","string.special"],["def","variableName.definition"],["tag","tagName"],["attribute","attributeName"],["type","typeName"],["builtin","variableName.standard"],["qualifier","modifier"],["error","invalid"],["header","heading"],["property","propertyName"]])ej[e]=function(e,t){let n=[];for(let i of t.split(" ")){let t=[];for(let n of i.split(".")){let i=e[n]||a.pJ[n];i?"function"==typeof i?t.length?t=t.map(i):eP(n,`Modifier ${n} used at start of tag`):t.length?eP(n,`Tag ${n} used as modifier`):t=Array.isArray(i)?i:[i]:eP(n,`Unknown highlighting tag ${n}`)}for(let e of t)n.push(e)}if(!n.length)return 0;let i=t.replace(/ /g,"_"),o=i+" "+n.map(e=>e.id),s=eO[o];if(s)return s.id;let l=eO[o]=r.Jq.define({id:eE.length,name:i,props:[(0,a.Gv)({[i]:n})]});return eE.push(l),l.id}(eT,t);function eP(e,t){eA.indexOf(e)>-1||(eA.push(e),console.warn(t))}s.Nm.RTL,s.Nm.LTR},19890:function(e,t,n){"use strict";n.d(t,{Fv:function(){return b},Q2:function(){return B},ir:function(){return k}});var i=n(70584),r=n(47253),o=n(479);class s{constructor(e,t,n){this.from=e,this.to=t,this.diagnostic=n}}class a{constructor(e,t,n){this.diagnostics=e,this.panel=t,this.selected=n}static init(e,t,n){let o=n.facet(x).markerFilter;o&&(e=o(e,n));let s=e.slice().sort((e,t)=>e.from-t.from||e.to-t.to),c=new r.f_,h=[],u=0,d=n.doc.iter(),f=0,p=n.doc.length;for(let e=0;;){let t,n,r=e==s.length?null:s[e];if(!r&&!h.length)break;if(h.length)t=u,n=h.reduce((e,t)=>Math.min(e,t.to),r&&r.from>t?r.from:1e8);else{if((t=r.from)>p)break;n=r.to,h.push(r),e++}for(;e<s.length;){let i=s[e];if(i.from==t&&(i.to>i.from||i.to==t))h.push(i),e++,n=Math.min(i.to,n);else{n=Math.min(i.from,n);break}}n=Math.min(n,p);let o=!1;if(h.some(e=>e.from==t&&(e.to==n||n==p))&&!(o=t==n)&&n-t<10){let e=t-(f+d.value.length);e>0&&(d.next(e),f=t);for(let e=t;;){if(e>=n){o=!0;break}if(!d.lineBreak&&f+d.value.length>e)break;e=f+d.value.length,f+=d.value.length,d.next()}}let a=O(h);if(o)c.add(t,t,i.p.widget({widget:new M(a),diagnostics:h.slice()}));else{let e=h.reduce((e,t)=>t.markClass?e+" "+t.markClass:e,"");c.add(t,n,i.p.mark({class:"cm-lintRange cm-lintRange-"+a+e,diagnostics:h.slice(),inclusiveEnd:h.some(e=>e.to>n)}))}if((u=n)==p)break;for(let e=0;e<h.length;e++)h[e].to<=u&&h.splice(e--,1)}let m=c.finish();return new a(m,t,l(m))}}function l(e,t=null,n=0){let i=null;return e.between(n,1e9,(e,n,{spec:r})=>{if(!(t&&0>r.diagnostics.indexOf(t))){if(i){if(0>r.diagnostics.indexOf(i.diagnostic))return!1;i=new s(i.from,n,i.diagnostic)}else i=new s(e,n,t||r.diagnostics[0])}}),i}function c(e,t){let n=t.pos,i=t.end||n,r=e.state.facet(x).hideOn(e,n,i);if(null!=r)return r;let o=e.startState.doc.lineAt(t.pos);return!!(e.effects.some(e=>e.is(u))||e.changes.touchesRange(o.from,Math.max(o.to,i)))}function h(e,t){return e.field(p,!1)?t:t.concat(r.Py.appendConfig.of(H))}let u=r.Py.define(),d=r.Py.define(),f=r.Py.define(),p=r.QQ.define({create:()=>new a(i.p.none,null,null),update(e,t){if(t.docChanged&&e.diagnostics.size){let n=e.diagnostics.map(t.changes),i=null,r=e.panel;if(e.selected){let r=t.changes.mapPos(e.selected.from,1);i=l(n,e.selected.diagnostic,r)||l(n,null,r)}!n.size&&r&&t.state.facet(x).autoPanel&&(r=null),e=new a(n,r,i)}for(let n of t.effects)if(n.is(u)){let i=t.state.facet(x).autoPanel?n.value.length?C.open:null:e.panel;e=a.init(n.value,i,t.state)}else n.is(d)?e=new a(e.diagnostics,n.value?C.open:null,e.selected):n.is(f)&&(e=new a(e.diagnostics,e.panel,n.value));return e},provide:e=>[i.mH.from(e,e=>e.panel),i.tk.decorations.from(e,e=>e.diagnostics)]}),m=i.p.mark({class:"cm-lintRange cm-lintRange-active"});function g(e,t){return(0,o.Z)("ul",{class:"cm-tooltip-lint"},t.map(t=>z(e,t,!1)))}let v=e=>{let t=e.state.field(p,!1);return!!t&&!!t.panel&&(e.dispatch({effects:d.of(!1)}),!0)},b=[{key:"Mod-Shift-m",run:e=>{let t=e.state.field(p,!1);t&&t.panel||e.dispatch({effects:h(e.state,[d.of(!0)])});let n=(0,i.Sd)(e,C.open);return n&&n.dom.querySelector(".cm-panel-lint ul").focus(),!0},preventDefault:!0},{key:"F8",run:e=>{let t=e.state.field(p,!1);if(!t)return!1;let n=e.state.selection.main,r=l(t.diagnostics,null,n.to+1);return!!(r||(r=l(t.diagnostics,null,0))&&(r.from!=n.from||r.to!=n.to))&&(e.dispatch({selection:{anchor:r.from,head:r.to},scrollIntoView:!0}),(0,i.iH)(e,r.from,1,{tooltip:D,until:e=>e.docChanged||e.newSelection.main.head<r.from||e.newSelection.main.head>r.to}),!0)}}],y=i.lg.fromClass(class{constructor(e){this.view=e,this.timeout=-1,this.set=!0;let{delay:t}=e.state.facet(x);this.lintTime=Date.now()+t,this.run=this.run.bind(this),this.timeout=setTimeout(this.run,t)}run(){clearTimeout(this.timeout);let e=Date.now();if(e<this.lintTime-10)this.timeout=setTimeout(this.run,this.lintTime-e);else{this.set=!1;let{state:e}=this.view,{sources:t}=e.facet(x);t.length&&function(e,t,n){let i=[],r=-1;for(let o of e)o.then(n=>{i.push(n),clearTimeout(r),i.length==e.length?t(i):r=setTimeout(()=>t(i),200)},n)}(t.map(e=>Promise.resolve(e(this.view))),t=>{if(this.view.state.doc==e.doc){var n,i;this.view.dispatch((n=this.view.state,i=t.reduce((e,t)=>e.concat(t)),{effects:h(n,[u.of(i)])}))}},e=>{(0,i.OO)(this.view.state,e)})}}update(e){let t=e.state.facet(x);(e.docChanged||t!=e.startState.facet(x)||t.needsRefresh&&t.needsRefresh(e))&&(this.lintTime=Date.now()+t.delay,this.set||(this.set=!0,this.timeout=setTimeout(this.run,t.delay)))}force(){this.set&&(this.lintTime=Date.now(),this.run())}destroy(){clearTimeout(this.timeout)}}),x=r.r$.define({combine:e=>({sources:e.map(e=>e.source).filter(e=>null!=e),...(0,r.BO)(e.map(e=>e.config),{delay:750,markerFilter:null,tooltipFilter:null,needsRefresh:null,hideOn:()=>null},{delay:Math.max,markerFilter:w,tooltipFilter:w,needsRefresh:(e,t)=>e?t?n=>e(n)||t(n):e:t,hideOn:(e,t)=>e?t?(n,i,r)=>e(n,i,r)||t(n,i,r):e:t,autoPanel:(e,t)=>e||t})})});function w(e,t){return e?t?(n,i)=>t(e(n,i),i):e:t}function k(e,t={}){return[x.of({source:e,config:t}),y,H]}function _(e){let t=[];if(e)n:for(let{name:n}of e){for(let e=0;e<n.length;e++){let i=n[e];if(/[a-zA-Z]/.test(i)&&!t.some(e=>e.toLowerCase()==i.toLowerCase())){t.push(i);continue n}}t.push("")}return t}function z(e,t,n){var i;let r=n?_(t.actions):[];return(0,o.Z)("li",{class:"cm-diagnostic cm-diagnostic-"+t.severity},(0,o.Z)("span",{class:"cm-diagnosticText"},t.renderMessage?t.renderMessage(e):t.message),null===(i=t.actions)||void 0===i?void 0:i.map((n,i)=>{let s=!1,a=i=>{if(i.preventDefault(),s)return;s=!0;let r=l(e.state.field(p).diagnostics,t);r&&n.apply(e,r.from,r.to)},{name:c}=n,h=r[i]?c.indexOf(r[i]):-1,u=h<0?c:[c.slice(0,h),(0,o.Z)("u",c.slice(h,h+1)),c.slice(h+1)],d=n.markClass?" "+n.markClass:"";return(0,o.Z)("button",{type:"button",class:"cm-diagnosticAction"+d,onclick:a,onmousedown:a,"aria-label":` Action: ${c}${h<0?"":` (access key "${r[i]})"`}.`},u)}),t.source&&(0,o.Z)("div",{class:"cm-diagnosticSource"},t.source))}class M extends i.l9{constructor(e){super(),this.sev=e}eq(e){return e.sev==this.sev}toDOM(){return(0,o.Z)("span",{class:"cm-lintPoint cm-lintPoint-"+this.sev})}}class S{constructor(e,t){this.diagnostic=t,this.id="item_"+Math.floor(4294967295*Math.random()).toString(16),this.dom=z(e,t,!0),this.dom.id=this.id,this.dom.setAttribute("role","option")}}class C{constructor(e){this.view=e,this.items=[],this.list=(0,o.Z)("ul",{tabIndex:0,role:"listbox","aria-label":this.view.state.phrase("Diagnostics"),onkeydown:t=>{if(!t.ctrlKey&&!t.altKey&&!t.metaKey){if(27==t.keyCode)v(this.view),this.view.focus();else if(38==t.keyCode||33==t.keyCode)this.moveSelection((this.selectedIndex-1+this.items.length)%this.items.length);else if(40==t.keyCode||34==t.keyCode)this.moveSelection((this.selectedIndex+1)%this.items.length);else if(36==t.keyCode)this.moveSelection(0);else if(35==t.keyCode)this.moveSelection(this.items.length-1);else if(13==t.keyCode)this.view.focus();else{if(!(t.keyCode>=65)||!(t.keyCode<=90)||!(this.selectedIndex>=0))return;let{diagnostic:n}=this.items[this.selectedIndex],i=_(n.actions);for(let r=0;r<i.length;r++)if(i[r].toUpperCase().charCodeAt(0)==t.keyCode){let t=l(this.view.state.field(p).diagnostics,n);t&&n.actions[r].apply(e,t.from,t.to)}}t.preventDefault()}},onclick:e=>{for(let t=0;t<this.items.length;t++)this.items[t].dom.contains(e.target)&&this.moveSelection(t)}}),this.dom=(0,o.Z)("div",{class:"cm-panel-lint"},this.list,(0,o.Z)("button",{type:"button",name:"close","aria-label":this.view.state.phrase("close"),onclick:()=>v(this.view)},"\xd7")),this.update()}get selectedIndex(){let e=this.view.state.field(p).selected;if(!e)return -1;for(let t=0;t<this.items.length;t++)if(this.items[t].diagnostic==e.diagnostic)return t;return -1}update(){let{diagnostics:e,selected:t}=this.view.state.field(p),n=0,i=!1,r=null,o=new Set;for(e.between(0,this.view.state.doc.length,(e,s,{spec:a})=>{for(let e of a.diagnostics){if(o.has(e))continue;o.add(e);let s=-1,a;for(let t=n;t<this.items.length;t++)if(this.items[t].diagnostic==e){s=t;break}s<0?(a=new S(this.view,e),this.items.splice(n,0,a),i=!0):(a=this.items[s],s>n&&(this.items.splice(n,s-n),i=!0)),t&&a.diagnostic==t.diagnostic?a.dom.hasAttribute("aria-selected")||(a.dom.setAttribute("aria-selected","true"),r=a):a.dom.hasAttribute("aria-selected")&&a.dom.removeAttribute("aria-selected"),n++}});n<this.items.length&&!(1==this.items.length&&this.items[0].diagnostic.from<0);)i=!0,this.items.pop();0==this.items.length&&(this.items.push(new S(this.view,{from:-1,to:-1,severity:"info",message:this.view.state.phrase("No diagnostics")})),i=!0),r?(this.list.setAttribute("aria-activedescendant",r.id),this.view.requestMeasure({key:this,read:()=>({sel:r.dom.getBoundingClientRect(),panel:this.list.getBoundingClientRect()}),write:({sel:e,panel:t})=>{let n=t.height/this.list.offsetHeight;e.top<t.top?this.list.scrollTop-=(t.top-e.top)/n:e.bottom>t.bottom&&(this.list.scrollTop+=(e.bottom-t.bottom)/n)}})):this.selectedIndex<0&&this.list.removeAttribute("aria-activedescendant"),i&&this.sync()}sync(){let e=this.list.firstChild;function t(){let t=e;e=t.nextSibling,t.remove()}for(let n of this.items)if(n.dom.parentNode==this.list){for(;e!=n.dom;)t();e=n.dom.nextSibling}else this.list.insertBefore(n.dom,e);for(;e;)t()}moveSelection(e){if(this.selectedIndex<0)return;let t=l(this.view.state.field(p).diagnostics,this.items[e].diagnostic);t&&this.view.dispatch({selection:{anchor:t.from,head:t.to},scrollIntoView:!0,effects:f.of(t)})}static open(e){return new C(e)}}function T(e,t='viewBox="0 0 40 40"'){return`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(e)}</svg>')`}function E(e){return T(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${e}" fill="none" stroke-width=".7"/>`,'width="6" height="3"')}let A=i.tk.baseTheme({".cm-diagnostic":{padding:"3px 6px 3px 8px",marginLeft:"-1px",display:"block",whiteSpace:"pre-wrap"},".cm-diagnostic-error":{borderLeft:"5px solid #d11"},".cm-diagnostic-warning":{borderLeft:"5px solid orange"},".cm-diagnostic-info":{borderLeft:"5px solid #999"},".cm-diagnostic-hint":{borderLeft:"5px solid #66d"},".cm-diagnosticAction":{font:"inherit",border:"none",padding:"2px 4px",backgroundColor:"#444",color:"white",borderRadius:"3px",marginLeft:"8px",cursor:"pointer"},".cm-diagnosticSource":{fontSize:"70%",opacity:.7},".cm-lintRange":{backgroundPosition:"left bottom",backgroundRepeat:"repeat-x",paddingBottom:"0.7px"},".cm-lintRange-error":{backgroundImage:E("#f11")},".cm-lintRange-warning":{backgroundImage:E("orange")},".cm-lintRange-info":{backgroundImage:E("#999")},".cm-lintRange-hint":{backgroundImage:E("#66d")},".cm-lintRange-active":{backgroundColor:"#ffdd9980"},".cm-tooltip-lint":{padding:0,margin:0},".cm-lintPoint":{position:"relative","&:after":{content:'""',position:"absolute",bottom:0,left:"-2px",borderLeft:"3px solid transparent",borderRight:"3px solid transparent",borderBottom:"4px solid #d11"}},".cm-lintPoint-warning":{"&:after":{borderBottomColor:"orange"}},".cm-lintPoint-info":{"&:after":{borderBottomColor:"#999"}},".cm-lintPoint-hint":{"&:after":{borderBottomColor:"#66d"}},".cm-panel.cm-panel-lint":{position:"relative","& ul":{maxHeight:"100px",overflowY:"auto","& [aria-selected]":{backgroundColor:"#ddd","& u":{textDecoration:"underline"}},"&:focus [aria-selected]":{background_fallback:"#bdf",backgroundColor:"Highlight",color_fallback:"white",color:"HighlightText"},"& u":{textDecoration:"none"},padding:0,margin:0},"& [name=close]":{position:"absolute",top:"0",right:"2px",background:"inherit",border:"none",font:"inherit",padding:0,margin:0}},"&dark .cm-lintRange-active":{backgroundColor:"#86714a80"},"&dark .cm-panel.cm-panel-lint ul":{"& [aria-selected]":{backgroundColor:"#2e343e"}}});function O(e){let t="hint",n=1;for(let r of e){var i;let e="error"==(i=r.severity)?4:"warning"==i?3:"info"==i?2:1;e>n&&(n=e,t=r.severity)}return t}class j extends i.SJ{constructor(e){super(),this.diagnostics=e,this.severity=O(e)}toDOM(e){let t=document.createElement("div");t.className="cm-lint-marker cm-lint-marker-"+this.severity;let n=this.diagnostics,i=e.state.facet(R).tooltipFilter;return i&&(n=i(n,e.state)),n.length&&(t.onmouseover=()=>(function(e,t,n){function i(){let i,r=e.elementAtHeight(t.getBoundingClientRect().top+5-e.documentTop);e.coordsAtPos(r.from)&&e.dispatch({effects:$.of({pos:r.from,above:!1,clip:!1,create:()=>({dom:g(e,n),getCoords:()=>t.getBoundingClientRect()})})}),t.onmouseout=t.onmousemove=null,i=n=>{let r=t.getBoundingClientRect();if(!(n.clientX>r.left-10)||!(n.clientX<r.right+10)||!(n.clientY>r.top-10)||!(n.clientY<r.bottom+10)){for(let e=n.target;e;e=e.parentNode)if(1==e.nodeType&&e.classList.contains("cm-tooltip-lint"))return;window.removeEventListener("mousemove",i),e.state.field(N)&&e.dispatch({effects:$.of(null)})}},window.addEventListener("mousemove",i)}let{hoverTime:r}=e.state.facet(R),o=setTimeout(i,r);t.onmouseout=()=>{clearTimeout(o),t.onmouseout=t.onmousemove=null},t.onmousemove=()=>{clearTimeout(o),o=setTimeout(i,r)}})(e,t,n)),t}}let P=(0,i.v5)({class:"cm-gutter-lint",markers:e=>e.state.field(I),widgetMarker:(e,t,n)=>{let i=[];return e.state.field(I).between(n.from,n.to,(e,t,r)=>{e>n.from&&e<n.to&&i.push(...r.diagnostics)}),i.length?new j(i):null}}),I=r.QQ.define({create:()=>r.Xs.empty,update(e,t){e=e.map(t.changes);let n=t.state.facet(R).markerFilter;for(let i of t.effects)if(i.is(u)){let o=i.value;n&&(o=n(o||[],t.state)),e=function(e,t){let n=Object.create(null);for(let i of t){let t=e.lineAt(i.from);(n[t.from]||(n[t.from]=[])).push(i)}let i=[];for(let e in n)i.push(new j(n[e]).range(+e));return r.Xs.of(i,!0)}(t.state.doc,o.slice(0))}return e}}),$=r.Py.define(),N=r.QQ.define({create:()=>null,update:(e,t)=>(e&&t.docChanged&&(e=c(t,e)?null:{...e,pos:t.changes.mapPos(e.pos)}),t.effects.reduce((e,t)=>t.is($)?t.value:e,e)),provide:e=>i.hJ.from(e)}),L=i.tk.baseTheme({".cm-gutter-lint":{width:"1.4em","& .cm-gutterElement":{padding:".2em"}},".cm-lint-marker":{width:"1em",height:"1em"},".cm-lint-marker-info":{content:T('<path fill="#aaf" stroke="#77e" stroke-width="6" stroke-linejoin="round" d="M5 5L35 5L35 35L5 35Z"/>')},".cm-lint-marker-warning":{content:T('<path fill="#fe8" stroke="#fd7" stroke-width="6" stroke-linejoin="round" d="M20 6L37 35L3 35Z"/>')},".cm-lint-marker-error":{content:T('<circle cx="20" cy="20" r="15" fill="#f87" stroke="#f43" stroke-width="6"/>')}}),D=(0,i.bF)(function(e,t,n){let{diagnostics:i}=e.state.field(p),r,o=-1,s=-1;i.between(t-(n<0?1:0),t+(n>0?1:0),(e,i,{spec:a})=>{if(t>=e&&t<=i&&(e==i||(t>e||n>0)&&(t<i||n<0)))return r=a.diagnostics,o=e,s=i,!1});let a=e.state.facet(x).tooltipFilter;return(r&&a&&(r=a(r,e.state)),r)?{pos:o,end:s,above:!0,create:()=>({dom:g(e,r)})}:null},{hideOn:c}),H=[p,i.tk.decorations.compute([p],e=>{let{selected:t,panel:n}=e.field(p);return t&&n&&t.from!=t.to?i.p.set([m.range(t.from,t.to)]):i.p.none}),D,A],R=r.r$.define({combine:e=>(0,r.BO)(e,{hoverTime:300,markerFilter:null,tooltipFilter:null})});function B(e={}){return[R.of(e),I,P,L,N]}},47253:function(e,t,n){"use strict";let i;n.d(t,{q6:function(){return eh},n0:function(){return E},as:function(){return A},D0:function(){return ey},jT:function(){return D},yy:function(){return ew},r$:function(){return B},gc:function(){return T},Wl:function(){return Q},Xs:function(){return eT},f_:function(){return eE},uU:function(){return e_},Py:function(){return ef},QQ:function(){return J},xv:function(){return d},YW:function(){return ep},gm:function(){return k},nZ:function(){return z},BO:function(){return ek},IS:function(){return eR},cp:function(){return w},Gz:function(){return eB},bg:function(){return _}});let r=[],o=[];function s(e){return e>=127462&&e<=127487}function a(e,t,n){if(t==e.length)return t;t&&c(e.charCodeAt(t))&&h(e.charCodeAt(t-1))&&t--;let i=l(e,t);for(t+=u(i);t<e.length;){let a=l(e,t);if(8205==i||8205==a||n&&function(e){if(e<768)return!1;for(let t=0,n=r.length;;){let i=t+n>>1;if(e<r[i])n=i;else{if(!(e>=o[i]))return!0;t=i+1}if(t==n)return!1}}(a))t+=u(a),i=a;else if(s(a)){let n=0,i=t-2;for(;i>=0&&s(l(e,i));)n++,i-=2;if(n%2==0)break;t+=2}else break}return t}function l(e,t){let n=e.charCodeAt(t);if(!h(n)||t+1==e.length)return n;let i=e.charCodeAt(t+1);return c(i)?(n-55296<<10)+(i-56320)+65536:n}function c(e){return e>=56320&&e<57344}function h(e){return e>=55296&&e<56320}function u(e){return e<65536?1:2}(()=>{let e="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map(e=>e?parseInt(e,36):1);for(let t=0,n=0;t<e.length;t++)(t%2?o:r).push(n+=e[t])})();class d{lineAt(e){if(e<0||e>this.length)throw RangeError(`Invalid position ${e} in document of length ${this.length}`);return this.lineInner(e,!1,1,0)}line(e){if(e<1||e>this.lines)throw RangeError(`Invalid line number ${e} in ${this.lines}-line document`);return this.lineInner(e,!0,1,0)}replace(e,t,n){[e,t]=x(this,e,t);let i=[];return this.decompose(0,e,i,2),n.length&&n.decompose(0,n.length,i,3),this.decompose(t,this.length,i,1),p.from(i,this.length-(t-e)+n.length)}append(e){return this.replace(this.length,this.length,e)}slice(e,t=this.length){[e,t]=x(this,e,t);let n=[];return this.decompose(e,t,n,0),p.from(n,t-e)}eq(e){if(e==this)return!0;if(e.length!=this.length||e.lines!=this.lines)return!1;let t=this.scanIdentical(e,1),n=this.length-this.scanIdentical(e,-1),i=new g(this),r=new g(e);for(let e=t,o=t;;){if(i.next(e),r.next(e),e=0,i.lineBreak!=r.lineBreak||i.done!=r.done||i.value!=r.value)return!1;if(o+=i.value.length,i.done||o>=n)return!0}}iter(e=1){return new g(this,e)}iterRange(e,t=this.length){return new v(this,e,t)}iterLines(e,t){let n;if(null==e)n=this.iter();else{null==t&&(t=this.lines+1);let i=this.line(e).from;n=this.iterRange(i,Math.max(i,t==this.lines+1?this.length:t<=1?0:this.line(t-1).to))}return new b(n)}toString(){return this.sliceString(0)}toJSON(){let e=[];return this.flatten(e),e}constructor(){}static of(e){if(0==e.length)throw RangeError("A document must have at least one line");return 1!=e.length||e[0]?e.length<=32?new f(e):p.from(f.split(e,[])):d.empty}}class f extends d{constructor(e,t=function(e){let t=-1;for(let n of e)t+=n.length+1;return t}(e)){super(),this.text=e,this.length=t}get lines(){return this.text.length}get children(){return null}lineInner(e,t,n,i){for(let r=0;;r++){let o=this.text[r],s=i+o.length;if((t?n:s)>=e)return new y(i,s,n,o);i=s+1,n++}}decompose(e,t,n,i){let r=e<=0&&t>=this.length?this:new f(m(this.text,[""],e,t),Math.min(t,this.length)-Math.max(0,e));if(1&i){let e=n.pop(),t=m(r.text,e.text.slice(),0,r.length);if(t.length<=32)n.push(new f(t,e.length+r.length));else{let e=t.length>>1;n.push(new f(t.slice(0,e)),new f(t.slice(e)))}}else n.push(r)}replace(e,t,n){if(!(n instanceof f))return super.replace(e,t,n);[e,t]=x(this,e,t);let i=m(this.text,m(n.text,m(this.text,[""],0,e)),t),r=this.length+n.length-(t-e);return i.length<=32?new f(i,r):p.from(f.split(i,[]),r)}sliceString(e,t=this.length,n="\n"){[e,t]=x(this,e,t);let i="";for(let r=0,o=0;r<=t&&o<this.text.length;o++){let s=this.text[o],a=r+s.length;r>e&&o&&(i+=n),e<a&&t>r&&(i+=s.slice(Math.max(0,e-r),t-r)),r=a+1}return i}flatten(e){for(let t of this.text)e.push(t)}scanIdentical(){return 0}static split(e,t){let n=[],i=-1;for(let r of e)n.push(r),i+=r.length+1,32==n.length&&(t.push(new f(n,i)),n=[],i=-1);return i>-1&&t.push(new f(n,i)),t}}class p extends d{constructor(e,t){for(let n of(super(),this.children=e,this.length=t,this.lines=0,e))this.lines+=n.lines}lineInner(e,t,n,i){for(let r=0;;r++){let o=this.children[r],s=i+o.length,a=n+o.lines-1;if((t?a:s)>=e)return o.lineInner(e,t,n,i);i=s+1,n=a+1}}decompose(e,t,n,i){for(let r=0,o=0;o<=t&&r<this.children.length;r++){let s=this.children[r],a=o+s.length;if(e<=a&&t>=o){let r=i&((o<=e?1:0)|(a>=t?2:0));o>=e&&a<=t&&!r?n.push(s):s.decompose(e-o,t-o,n,r)}o=a+1}}replace(e,t,n){if([e,t]=x(this,e,t),n.lines<this.lines)for(let i=0,r=0;i<this.children.length;i++){let o=this.children[i],s=r+o.length;if(e>=r&&t<=s){let a=o.replace(e-r,t-r,n),l=this.lines-o.lines+a.lines;if(a.lines<l>>4&&a.lines>l>>6){let r=this.children.slice();return r[i]=a,new p(r,this.length-(t-e)+n.length)}return super.replace(r,s,a)}r=s+1}return super.replace(e,t,n)}sliceString(e,t=this.length,n="\n"){[e,t]=x(this,e,t);let i="";for(let r=0,o=0;r<this.children.length&&o<=t;r++){let s=this.children[r],a=o+s.length;o>e&&r&&(i+=n),e<a&&t>o&&(i+=s.sliceString(e-o,t-o,n)),o=a+1}return i}flatten(e){for(let t of this.children)t.flatten(e)}scanIdentical(e,t){if(!(e instanceof p))return 0;let n=0,[i,r,o,s]=t>0?[0,0,this.children.length,e.children.length]:[this.children.length-1,e.children.length-1,-1,-1];for(;;i+=t,r+=t){if(i==o||r==s)return n;let a=this.children[i],l=e.children[r];if(a!=l)return n+a.scanIdentical(l,t);n+=a.length+1}}static from(e,t=e.reduce((e,t)=>e+t.length+1,-1)){let n=0;for(let t of e)n+=t.lines;if(n<32){let n=[];for(let t of e)t.flatten(n);return new f(n,t)}let i=Math.max(32,n>>5),r=i<<1,o=i>>1,s=[],a=0,l=-1,c=[];function h(){0!=a&&(s.push(1==c.length?c[0]:p.from(c,l)),l=-1,a=c.length=0)}for(let t of e)!function e(t){let n;if(t.lines>r&&t instanceof p)for(let n of t.children)e(n);else t.lines>o&&(a>o||!a)?(h(),s.push(t)):t instanceof f&&a&&(n=c[c.length-1])instanceof f&&t.lines+n.lines<=32?(a+=t.lines,l+=t.length+1,c[c.length-1]=new f(n.text.concat(t.text),n.length+1+t.length)):(a+t.lines>i&&h(),a+=t.lines,l+=t.length+1,c.push(t))}(t);return h(),1==s.length?s[0]:new p(s,t)}}function m(e,t,n=0,i=1e9){for(let r=0,o=0,s=!0;o<e.length&&r<=i;o++){let a=e[o],l=r+a.length;l>=n&&(l>i&&(a=a.slice(0,i-r)),r<n&&(a=a.slice(n-r)),s?(t[t.length-1]+=a,s=!1):t.push(a)),r=l+1}return t}d.empty=new f([""],0);class g{constructor(e,t=1){this.dir=t,this.done=!1,this.lineBreak=!1,this.value="",this.nodes=[e],this.offsets=[t>0?1:(e instanceof f?e.text.length:e.children.length)<<1]}nextInner(e,t){for(this.done=this.lineBreak=!1;;){let n=this.nodes.length-1,i=this.nodes[n],r=this.offsets[n],o=r>>1,s=i instanceof f?i.text.length:i.children.length;if(o==(t>0?s:0)){if(0==n)return this.done=!0,this.value="",this;t>0&&this.offsets[n-1]++,this.nodes.pop(),this.offsets.pop()}else if((1&r)==(t>0?0:1)){if(this.offsets[n]+=t,0==e)return this.lineBreak=!0,this.value="\n",this;e--}else if(i instanceof f){let r=i.text[o+(t<0?-1:0)];if(this.offsets[n]+=t,r.length>Math.max(0,e))return this.value=0==e?r:t>0?r.slice(e):r.slice(0,r.length-e),this;e-=r.length}else{let r=i.children[o+(t<0?-1:0)];e>r.length?(e-=r.length,this.offsets[n]+=t):(t<0&&this.offsets[n]--,this.nodes.push(r),this.offsets.push(t>0?1:(r instanceof f?r.text.length:r.children.length)<<1))}}}next(e=0){return e<0&&(this.nextInner(-e,-this.dir),e=this.value.length),this.nextInner(e,this.dir)}}class v{constructor(e,t,n){this.value="",this.done=!1,this.cursor=new g(e,t>n?-1:1),this.pos=t>n?e.length:0,this.from=Math.min(t,n),this.to=Math.max(t,n)}nextInner(e,t){if(t<0?this.pos<=this.from:this.pos>=this.to)return this.value="",this.done=!0,this;e+=Math.max(0,t<0?this.pos-this.to:this.from-this.pos);let n=t<0?this.pos-this.from:this.to-this.pos;e>n&&(e=n),n-=e;let{value:i}=this.cursor.next(e);return this.pos+=(i.length+e)*t,this.value=i.length<=n?i:t<0?i.slice(i.length-n):i.slice(0,n),this.done=!this.value,this}next(e=0){return e<0?e=Math.max(e,this.from-this.pos):e>0&&(e=Math.min(e,this.to-this.pos)),this.nextInner(e,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&""!=this.value}}class b{constructor(e){this.inner=e,this.afterBreak=!0,this.value="",this.done=!1}next(e=0){let{done:t,lineBreak:n,value:i}=this.inner.next(e);return t&&this.afterBreak?(this.value="",this.afterBreak=!1):t?(this.done=!0,this.value=""):n?this.afterBreak?this.value="":(this.afterBreak=!0,this.next()):(this.value=i,this.afterBreak=!1),this}get lineBreak(){return!1}}"undefined"!=typeof Symbol&&(d.prototype[Symbol.iterator]=function(){return this.iter()},g.prototype[Symbol.iterator]=v.prototype[Symbol.iterator]=b.prototype[Symbol.iterator]=function(){return this});class y{constructor(e,t,n,i){this.from=e,this.to=t,this.number=n,this.text=i}get length(){return this.to-this.from}}function x(e,t,n){return[t=Math.max(0,Math.min(e.length,t)),Math.max(t,Math.min(e.length,n))]}function w(e,t,n=!0,i=!0){return function(e,t,n=!0,i=!0){return(n?a:function(e,t,n){for(;t>1;){let i=a(e,t-2,n);if(i<t)return i;t--}return 0})(e,t,i)}(e,t,n,i)}function k(e,t){let n=e.charCodeAt(t);if(!(n>=55296&&n<56320)||t+1==e.length)return n;let i=e.charCodeAt(t+1);return i>=56320&&i<57344?(n-55296<<10)+(i-56320)+65536:n}function _(e){return e<=65535?String.fromCharCode(e):String.fromCharCode(((e-=65536)>>10)+55296,(1023&e)+56320)}function z(e){return e<65536?1:2}let M=/\r\n?|\n/;var S,C,T=((S=T||(T={}))[S.Simple=0]="Simple",S[S.TrackDel=1]="TrackDel",S[S.TrackBefore=2]="TrackBefore",S[S.TrackAfter=3]="TrackAfter",S);class E{constructor(e){this.sections=e}get length(){let e=0;for(let t=0;t<this.sections.length;t+=2)e+=this.sections[t];return e}get newLength(){let e=0;for(let t=0;t<this.sections.length;t+=2){let n=this.sections[t+1];e+=n<0?this.sections[t]:n}return e}get empty(){return 0==this.sections.length||2==this.sections.length&&this.sections[1]<0}iterGaps(e){for(let t=0,n=0,i=0;t<this.sections.length;){let r=this.sections[t++],o=this.sections[t++];o<0?(e(n,i,r),i+=r):i+=o,n+=r}}iterChangedRanges(e,t=!1){P(this,e,t)}get invertedDesc(){let e=[];for(let t=0;t<this.sections.length;){let n=this.sections[t++],i=this.sections[t++];i<0?e.push(n,i):e.push(i,n)}return new E(e)}composeDesc(e){return this.empty?e:e.empty?this:$(this,e)}mapDesc(e,t=!1){return e.empty?this:I(this,e,t)}mapPos(e,t=-1,n=T.Simple){let i=0,r=0;for(let o=0;o<this.sections.length;){let s=this.sections[o++],a=this.sections[o++],l=i+s;if(a<0){if(l>e)return r+(e-i);r+=s}else{if(n!=T.Simple&&l>=e&&(n==T.TrackDel&&i<e&&l>e||n==T.TrackBefore&&i<e||n==T.TrackAfter&&l>e))return null;if(l>e||l==e&&t<0&&!s)return e==i||t<0?r:r+a;r+=a}i=l}if(e>i)throw RangeError(`Position ${e} is out of range for changeset of length ${i}`);return r}touchesRange(e,t=e){for(let n=0,i=0;n<this.sections.length&&i<=t;){let r=this.sections[n++],o=this.sections[n++],s=i+r;if(o>=0&&i<=t&&s>=e)return!(i<e)||!(s>t)||"cover";i=s}return!1}toString(){let e="";for(let t=0;t<this.sections.length;){let n=this.sections[t++],i=this.sections[t++];e+=(e?" ":"")+n+(i>=0?":"+i:"")}return e}toJSON(){return this.sections}static fromJSON(e){if(!Array.isArray(e)||e.length%2||e.some(e=>"number"!=typeof e))throw RangeError("Invalid JSON representation of ChangeDesc");return new E(e)}static create(e){return new E(e)}}class A extends E{constructor(e,t){super(e),this.inserted=t}apply(e){if(this.length!=e.length)throw RangeError("Applying change set to a document with the wrong length");return P(this,(t,n,i,r,o)=>e=e.replace(i,i+(n-t),o),!1),e}mapDesc(e,t=!1){return I(this,e,t,!0)}invert(e){let t=this.sections.slice(),n=[];for(let i=0,r=0;i<t.length;i+=2){let o=t[i],s=t[i+1];if(s>=0){t[i]=s,t[i+1]=o;let a=i>>1;for(;n.length<a;)n.push(d.empty);n.push(o?e.slice(r,r+o):d.empty)}r+=o}return new A(t,n)}compose(e){return this.empty?e:e.empty?this:$(this,e,!0)}map(e,t=!1){return e.empty?this:I(this,e,t,!0)}iterChanges(e,t=!1){P(this,e,t)}get desc(){return E.create(this.sections)}filter(e){let t=[],n=[],i=[],r=new N(this);i:for(let o=0,s=0;;){let a=o==e.length?1e9:e[o++];for(;s<a||s==a&&0==r.len;){if(r.done)break i;let e=Math.min(r.len,a-s);O(i,e,-1);let o=-1==r.ins?-1:0==r.off?r.ins:0;O(t,e,o),o>0&&j(n,t,r.text),r.forward(e),s+=e}let l=e[o++];for(;s<l;){if(r.done)break i;let e=Math.min(r.len,l-s);O(t,e,-1),O(i,e,-1==r.ins?-1:0==r.off?r.ins:0),r.forward(e),s+=e}}return{changes:new A(t,n),filtered:E.create(i)}}toJSON(){let e=[];for(let t=0;t<this.sections.length;t+=2){let n=this.sections[t],i=this.sections[t+1];i<0?e.push(n):0==i?e.push([n]):e.push([n].concat(this.inserted[t>>1].toJSON()))}return e}static of(e,t,n){let i=[],r=[],o=0,s=null;function a(e=!1){if(!e&&!i.length)return;o<t&&O(i,t-o,-1);let n=new A(i,r);s=s?s.compose(n.map(s)):n,i=[],r=[],o=0}return!function e(l){if(Array.isArray(l))for(let t of l)e(t);else if(l instanceof A){if(l.length!=t)throw RangeError(`Mismatched change set length (got ${l.length}, expected ${t})`);a(),s=s?s.compose(l.map(s)):l}else{let{from:e,to:s=e,insert:c}=l;if(e>s||e<0||s>t)throw RangeError(`Invalid change range ${e} to ${s} (in doc of length ${t})`);let h=c?"string"==typeof c?d.of(c.split(n||M)):c:d.empty,u=h.length;if(e==s&&0==u)return;e<o&&a(),e>o&&O(i,e-o,-1),O(i,s-e,u),j(r,i,h),o=s}}(e),a(!s),s}static empty(e){return new A(e?[e,-1]:[],[])}static fromJSON(e){if(!Array.isArray(e))throw RangeError("Invalid JSON representation of ChangeSet");let t=[],n=[];for(let i=0;i<e.length;i++){let r=e[i];if("number"==typeof r)t.push(r,-1);else if(!Array.isArray(r)||"number"!=typeof r[0]||r.some((e,t)=>t&&"string"!=typeof e))throw RangeError("Invalid JSON representation of ChangeSet");else if(1==r.length)t.push(r[0],0);else{for(;n.length<i;)n.push(d.empty);n[i]=d.of(r.slice(1)),t.push(r[0],n[i].length)}}return new A(t,n)}static createSet(e,t){return new A(e,t)}}function O(e,t,n,i=!1){if(0==t&&n<=0)return;let r=e.length-2;r>=0&&n<=0&&n==e[r+1]?e[r]+=t:r>=0&&0==t&&0==e[r]?e[r+1]+=n:i?(e[r]+=t,e[r+1]+=n):e.push(t,n)}function j(e,t,n){if(0==n.length)return;let i=t.length-2>>1;if(i<e.length)e[e.length-1]=e[e.length-1].append(n);else{for(;e.length<i;)e.push(d.empty);e.push(n)}}function P(e,t,n){let i=e.inserted;for(let r=0,o=0,s=0;s<e.sections.length;){let a=e.sections[s++],l=e.sections[s++];if(l<0)r+=a,o+=a;else{let c=r,h=o,u=d.empty;for(;c+=a,h+=l,l&&i&&(u=u.append(i[s-2>>1])),!n&&s!=e.sections.length&&!(e.sections[s+1]<0);)a=e.sections[s++],l=e.sections[s++];t(r,c,o,h,u),r=c,o=h}}}function I(e,t,n,i=!1){let r=[],o=i?[]:null,s=new N(e),a=new N(t);for(let e=-1;;){if(s.done&&a.len||a.done&&s.len)throw Error("Mismatched change set lengths");if(-1==s.ins&&-1==a.ins){let e=Math.min(s.len,a.len);O(r,e,-1),s.forward(e),a.forward(e)}else if(a.ins>=0&&(s.ins<0||e==s.i||0==s.off&&(a.len<s.len||a.len==s.len&&!n))){let t=a.len;for(O(r,a.ins,-1);t;){let n=Math.min(s.len,t);s.ins>=0&&e<s.i&&s.len<=n&&(O(r,0,s.ins),o&&j(o,r,s.text),e=s.i),s.forward(n),t-=n}a.next()}else if(s.ins>=0){let t=0,n=s.len;for(;n;)if(-1==a.ins){let e=Math.min(n,a.len);t+=e,n-=e,a.forward(e)}else if(0==a.ins&&a.len<n)n-=a.len,a.next();else break;O(r,t,e<s.i?s.ins:0),o&&e<s.i&&j(o,r,s.text),e=s.i,s.forward(s.len-n)}else if(s.done&&a.done)return o?A.createSet(r,o):E.create(r);else throw Error("Mismatched change set lengths")}}function $(e,t,n=!1){let i=[],r=n?[]:null,o=new N(e),s=new N(t);for(let e=!1;;){if(o.done&&s.done)return r?A.createSet(i,r):E.create(i);if(0==o.ins)O(i,o.len,0,e),o.next();else if(0!=s.len||s.done){if(o.done||s.done)throw Error("Mismatched change set lengths");{let t=Math.min(o.len2,s.len),n=i.length;if(-1==o.ins){let n=-1==s.ins?-1:s.off?0:s.ins;O(i,t,n,e),r&&n&&j(r,i,s.text)}else -1==s.ins?(O(i,o.off?0:o.len,t,e),r&&j(r,i,o.textBit(t))):(O(i,o.off?0:o.len,s.off?0:s.ins,e),r&&!s.off&&j(r,i,s.text));e=(o.ins>t||s.ins>=0&&s.len>t)&&(e||i.length>n),o.forward2(t),s.forward(t)}}else O(i,0,s.ins,e),r&&j(r,i,s.text),s.next()}}class N{constructor(e){this.set=e,this.i=0,this.next()}next(){let{sections:e}=this.set;this.i<e.length?(this.len=e[this.i++],this.ins=e[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){return -2==this.ins}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:e}=this.set,t=this.i-2>>1;return t>=e.length?d.empty:e[t]}textBit(e){let{inserted:t}=this.set,n=this.i-2>>1;return n>=t.length&&!e?d.empty:t[n].slice(this.off,null==e?void 0:this.off+e)}forward(e){e==this.len?this.next():(this.len-=e,this.off+=e)}forward2(e){-1==this.ins?this.forward(e):e==this.ins?this.next():(this.ins-=e,this.off+=e)}}class L{constructor(e,t,n,i){this.from=e,this.to=t,this.flags=n,this.goalColumn=i}get anchor(){return 32&this.flags?this.to:this.from}get head(){return 32&this.flags?this.from:this.to}get empty(){return this.from==this.to}get assoc(){return 8&this.flags?-1:16&this.flags?1:0}get undirectional(){return(64&this.flags)>0}get bidiLevel(){let e=7&this.flags;return 7==e?null:e}map(e,t=-1){let n,i;return this.empty?n=i=e.mapPos(this.from,t):(n=e.mapPos(this.from,1),i=e.mapPos(this.to,-1)),n==this.from&&i==this.to?this:new L(n,i,this.flags,this.goalColumn)}extend(e,t=e,n=0){if(e<=this.anchor&&t>=this.anchor)return D.range(e,t,void 0,void 0,n);let i=Math.abs(e-this.anchor)>Math.abs(t-this.anchor)?e:t;return D.range(this.anchor,i,void 0,void 0,n)}eq(e,t=!1){return this.anchor==e.anchor&&this.head==e.head&&this.goalColumn==e.goalColumn&&(!t||!this.empty||this.assoc==e.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(e){if(!e||"number"!=typeof e.anchor||"number"!=typeof e.head)throw RangeError("Invalid JSON representation for SelectionRange");return D.range(e.anchor,e.head)}static create(e,t,n,i){return new L(e,t,n,i)}}class D{constructor(e,t){this.ranges=e,this.mainIndex=t}map(e,t=-1){return e.empty?this:D.create(this.ranges.map(n=>n.map(e,t)),this.mainIndex)}eq(e,t=!1){if(this.ranges.length!=e.ranges.length||this.mainIndex!=e.mainIndex)return!1;for(let n=0;n<this.ranges.length;n++)if(!this.ranges[n].eq(e.ranges[n],t))return!1;return!0}get main(){return this.ranges[this.mainIndex]}asSingle(){return 1==this.ranges.length?this:new D([this.main],0)}addRange(e,t=!0){return D.create([e].concat(this.ranges),t?0:this.mainIndex+1)}replaceRange(e,t=this.mainIndex){let n=this.ranges.slice();return n[t]=e,D.create(n,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(e=>e.toJSON()),main:this.mainIndex}}static fromJSON(e){if(!e||!Array.isArray(e.ranges)||"number"!=typeof e.main||e.main>=e.ranges.length)throw RangeError("Invalid JSON representation for EditorSelection");return new D(e.ranges.map(e=>L.fromJSON(e)),e.main)}static single(e,t=e){return new D([D.range(e,t)],0)}static create(e,t=0){if(0==e.length)throw RangeError("A selection needs at least one range");for(let n=0,i=0;i<e.length;i++){let r=e[i];if(r.empty?r.from<=n:r.from<n)return D.normalized(e.slice(),t);n=r.to}return new D(e,t)}static cursor(e,t=0,n,i){return L.create(e,e,(0==t?0:t<0?8:16)|(null==n?7:Math.min(6,n)),i)}static range(e,t,n,i,r){let o=null==i?7:Math.min(6,i);return r||e==t||(r=t<e?1:-1),r&&(o|=r<0?8:16),t<e?L.create(t,e,32|o,n):L.create(e,t,o,n)}static undirectionalRange(e,t){return L.create(e,t,64,void 0)}static normalized(e,t=0){let n=e[t];e.sort((e,t)=>e.from-t.from),t=e.indexOf(n);for(let n=1;n<e.length;n++){let i=e[n],r=e[n-1];if(i.empty?i.from<=r.to:i.from<r.to){let o=r.from,s=Math.max(i.to,r.to);n<=t&&t--,e.splice(--n,2,i.anchor>i.head?D.range(s,o):D.range(o,s))}}return new D(e,t)}}function H(e,t){for(let n of e.ranges)if(n.to>t)throw RangeError("Selection points outside of document")}let R=0;class B{constructor(e,t,n,i,r){this.combine=e,this.compareInput=t,this.compare=n,this.isStatic=i,this.id=R++,this.default=e([]),this.extensions="function"==typeof r?r(this):r}get reader(){return this}static define(e={}){return new B(e.combine||(e=>e),e.compareInput||((e,t)=>e===t),e.compare||(e.combine?(e,t)=>e===t:V),!!e.static,e.enables)}of(e){return new F([],this,0,e)}compute(e,t){if(this.isStatic)throw Error("Can't compute a static facet");return new F(e,this,1,t)}computeN(e,t){if(this.isStatic)throw Error("Can't compute a static facet");return new F(e,this,2,t)}from(e,t){return t||(t=e=>e),this.compute([e],n=>t(n.field(e)))}}function V(e,t){return e==t||e.length==t.length&&e.every((e,n)=>e===t[n])}class F{constructor(e,t,n,i){this.dependencies=e,this.facet=t,this.type=n,this.value=i,this.id=R++}dynamicSlot(e){var t;let n=this.value,i=this.facet.compareInput,r=this.id,o=e[r]>>1,s=2==this.type,a=!1,l=!1,c=[];for(let n of this.dependencies)"doc"==n?a=!0:"selection"==n?l=!0:((null!==(t=e[n.id])&&void 0!==t?t:1)&1)==0&&c.push(e[n.id]);return{create:e=>(e.values[o]=n(e),1),update(e,t){if(a&&t.docChanged||l&&(t.docChanged||t.selection)||W(e,c)){let t=n(e);if(s?!U(t,e.values[o],i):!i(t,e.values[o]))return e.values[o]=t,1}return 0},reconfigure:(e,t)=>{let a,l=t.config.address[r];if(null!=l){let r=en(t,l);if(this.dependencies.every(n=>n instanceof B?t.facet(n)===e.facet(n):!(n instanceof J)||t.field(n,!1)==e.field(n,!1))||(s?U(a=n(e),r,i):i(a=n(e),r)))return e.values[o]=r,0}else a=n(e);return e.values[o]=a,1}}}get extension(){return this}}function U(e,t,n){if(e.length!=t.length)return!1;for(let i=0;i<e.length;i++)if(!n(e[i],t[i]))return!1;return!0}function W(e,t){let n=!1;for(let i of t)1&et(e,i)&&(n=!0);return n}let q=B.define({static:!0});class J{constructor(e,t,n,i,r){this.id=e,this.createF=t,this.updateF=n,this.compareF=i,this.spec=r,this.provides=void 0}static define(e){let t=new J(R++,e.create,e.update,e.compare||((e,t)=>e===t),e);return e.provide&&(t.provides=e.provide(t)),t}create(e){let t=e.facet(q).find(e=>e.field==this);return((null==t?void 0:t.create)||this.createF)(e)}slot(e){let t=e[this.id]>>1;return{create:e=>(e.values[t]=this.create(e),1),update:(e,n)=>{let i=e.values[t],r=this.updateF(i,n);return this.compareF(i,r)?0:(e.values[t]=r,1)},reconfigure:(e,n)=>{let i=e.facet(q),r=n.facet(q),o;return(o=i.find(e=>e.field==this))&&o!=r.find(e=>e.field==this)?(e.values[t]=o.create(e),1):null!=n.config.address[this.id]?(e.values[t]=n.field(this),0):(e.values[t]=this.create(e),1)}}}init(e){return[this,q.of({field:this,create:e})]}get extension(){return this}}let Z={lowest:4,low:3,default:2,high:1,highest:0};function Y(e){return t=>new X(t,e)}let Q={highest:Y(Z.highest),high:Y(Z.high),default:Y(Z.default),low:Y(Z.low),lowest:Y(Z.lowest)};class X{constructor(e,t){this.inner=e,this.prec=t}get extension(){return this}}class G{of(e){return new K(this,e)}reconfigure(e){return G.reconfigure.of({compartment:this,extension:e})}get(e){return e.config.compartments.get(this)}}class K{constructor(e,t){this.compartment=e,this.inner=t}get extension(){return this}}class ee{constructor(e,t,n,i,r,o){for(this.base=e,this.compartments=t,this.dynamicSlots=n,this.address=i,this.staticValues=r,this.facets=o,this.statusTemplate=[];this.statusTemplate.length<n.length;)this.statusTemplate.push(0)}staticFacet(e){let t=this.address[e.id];return null==t?e.default:this.staticValues[t>>1]}static resolve(e,t,n){let i,r,o=[],s=Object.create(null),a=new Map;for(let n of(i=[[],[],[],[],[]],r=new Map,!function e(n,o){let s=r.get(n);if(null!=s){if(s<=o)return;let e=i[s].indexOf(n);e>-1&&i[s].splice(e,1),n instanceof K&&a.delete(n.compartment)}if(r.set(n,o),Array.isArray(n))for(let t of n)e(t,o);else if(n instanceof K){if(a.has(n.compartment))throw RangeError("Duplicate use of compartment in extensions");let i=t.get(n.compartment)||n.inner;a.set(n.compartment,i),e(i,o)}else if(n instanceof X)e(n.inner,n.prec);else if(n instanceof J)i[o].push(n),n.provides&&e(n.provides,o);else if(n instanceof F)i[o].push(n),n.facet.extensions&&e(n.facet.extensions,Z.default);else{let t=n.extension;if(!t)throw Error(`Unrecognized extension value in extension set (${n}).`);if(t==n)throw Error(`Unrecognized extension value in extension set (${n}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);e(t,o)}}(e,Z.default),i.reduce((e,t)=>e.concat(t))))n instanceof J?o.push(n):(s[n.facet.id]||(s[n.facet.id]=[])).push(n);let l=Object.create(null),c=[],h=[];for(let e of o)l[e.id]=h.length<<1,h.push(t=>e.slot(t));let u=null==n?void 0:n.config.facets;for(let e in s){let t=s[e],i=t[0].facet,r=u&&u[e]||[];if(t.every(e=>0==e.type)){if(l[i.id]=c.length<<1|1,V(r,t))c.push(n.facet(i));else{let e=i.combine(t.map(e=>e.value));c.push(n&&i.compare(e,n.facet(i))?n.facet(i):e)}}else{for(let e of t)0==e.type?(l[e.id]=c.length<<1|1,c.push(e.value)):(l[e.id]=h.length<<1,h.push(t=>e.dynamicSlot(t)));l[i.id]=h.length<<1,h.push(e=>(function(e,t,n){let i=n.map(t=>e[t.id]),r=n.map(e=>e.type),o=i.filter(e=>!(1&e)),s=e[t.id]>>1;function a(e){let n=[];for(let t=0;t<i.length;t++){let o=en(e,i[t]);if(2==r[t])for(let e of o)n.push(e);else n.push(o)}return t.combine(n)}return{create(e){for(let t of i)et(e,t);return e.values[s]=a(e),1},update(e,n){if(!W(e,o))return 0;let i=a(e);return t.compare(i,e.values[s])?0:(e.values[s]=i,1)},reconfigure(e,r){let o=W(e,i),l=r.config.facets[t.id],c=r.facet(t);if(l&&!o&&V(n,l))return e.values[s]=c,0;let h=a(e);return t.compare(h,c)?(e.values[s]=c,0):(e.values[s]=h,1)}}})(e,i,t))}}return new ee(e,a,h.map(e=>e(l)),l,c,s)}}function et(e,t){if(1&t)return 2;let n=t>>1,i=e.status[n];if(4==i)throw Error("Cyclic dependency between fields and/or facets");if(2&i)return i;e.status[n]=4;let r=e.computeSlot(e,e.config.dynamicSlots[n]);return e.status[n]=2|r}function en(e,t){return 1&t?e.config.staticValues[t>>1]:e.values[t>>1]}let ei=B.define(),er=B.define({combine:e=>e.some(e=>e),static:!0}),eo=B.define({combine:e=>e.length?e[0]:void 0,static:!0}),es=B.define(),ea=B.define(),el=B.define(),ec=B.define({combine:e=>!!e.length&&e[0]});class eh{constructor(e,t){this.type=e,this.value=t}static define(){return new eu}}class eu{of(e){return new eh(this,e)}}class ed{constructor(e){this.map=e}of(e){return new ef(this,e)}}class ef{constructor(e,t){this.type=e,this.value=t}map(e){let t=this.type.map(this.value,e);return void 0===t?void 0:t==this.value?this:new ef(this.type,t)}is(e){return this.type==e}static define(e={}){return new ed(e.map||(e=>e))}static mapEffects(e,t){if(!e.length)return e;let n=[];for(let i of e){let e=i.map(t);e&&n.push(e)}return n}}ef.reconfigure=ef.define(),ef.appendConfig=ef.define();class ep{constructor(e,t,n,i,r,o){this.startState=e,this.changes=t,this.selection=n,this.effects=i,this.annotations=r,this.scrollIntoView=o,this._doc=null,this._state=null,n&&H(n,t.newLength),r.some(e=>e.type==ep.time)||(this.annotations=r.concat(ep.time.of(Date.now())))}static create(e,t,n,i,r,o){return new ep(e,t,n,i,r,o)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(this),this._state}annotation(e){for(let t of this.annotations)if(t.type==e)return t.value}get docChanged(){return!this.changes.empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(e){let t=this.annotation(ep.userEvent);return!!(t&&(t==e||t.length>e.length&&t.slice(0,e.length)==e&&"."==t[e.length]))}}function em(e,t,n){var i;let r,o,s;return n?(r=t.changes,o=A.empty(t.changes.length),s=e.changes.compose(t.changes)):(r=t.changes.map(e.changes),o=e.changes.mapDesc(t.changes,!0),s=e.changes.compose(r)),{changes:s,selection:t.selection?t.selection.map(o):null===(i=e.selection)||void 0===i?void 0:i.map(r),effects:ef.mapEffects(e.effects,r).concat(ef.mapEffects(t.effects,o)),annotations:e.annotations.length?e.annotations.concat(t.annotations):t.annotations,scrollIntoView:e.scrollIntoView||t.scrollIntoView}}function eg(e,t,n){let i=t.selection,r=eb(t.annotations);return t.userEvent&&(r=r.concat(ep.userEvent.of(t.userEvent))),{changes:t.changes instanceof A?t.changes:A.of(t.changes||[],n,e.facet(eo)),selection:i&&(i instanceof D?i:D.single(i.anchor,i.head)),effects:eb(t.effects),annotations:r,scrollIntoView:!!t.scrollIntoView}}ep.time=eh.define(),ep.userEvent=eh.define(),ep.addToHistory=eh.define(),ep.remote=eh.define();let ev=[];function eb(e){return null==e?ev:Array.isArray(e)?e:[e]}var ey=((C=ey||(ey={}))[C.Word=0]="Word",C[C.Space=1]="Space",C[C.Other=2]="Other",C);let ex=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;try{i=RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch(e){}class ew{constructor(e,t,n,i,r,o){this.config=e,this.doc=t,this.selection=n,this.values=i,this.status=e.statusTemplate.slice(),this.computeSlot=r,o&&(o._state=this);for(let e=0;e<this.config.dynamicSlots.length;e++)et(this,e<<1);this.computeSlot=null}field(e,t=!0){let n=this.config.address[e.id];if(null==n){if(t)throw RangeError("Field is not present in this state");return}return et(this,n),en(this,n)}update(...e){return function e(t,n,i){let r=eg(t,n.length?n[0]:{},t.doc.length);n.length&&!1===n[0].filter&&(i=!1);for(let e=1;e<n.length;e++){!1===n[e].filter&&(i=!1);let o=!!n[e].sequential;r=em(r,eg(t,n[e],o?r.changes.newLength:t.doc.length),o)}let o=ep.create(t,r.changes,r.selection,r.effects,r.annotations,r.scrollIntoView);return function(e){let t=e.startState,n=t.facet(el),i=e;for(let r=n.length-1;r>=0;r--){let o=n[r](e);o&&Object.keys(o).length&&(i=em(i,eg(t,o,e.changes.newLength),!0))}return i==e?e:ep.create(t,e.changes,e.selection,i.effects,i.annotations,i.scrollIntoView)}(i?function(t){let n=t.startState,i=!0;for(let e of n.facet(es)){let n=e(t);if(!1===n){i=!1;break}Array.isArray(n)&&(i=!0===i?n:function(e,t){let n=[];for(let i=0,r=0;;){let o,s;if(i<e.length&&(r==t.length||t[r]>=e[i]))o=e[i++],s=e[i++];else{if(!(r<t.length))return n;o=t[r++],s=t[r++]}!n.length||n[n.length-1]<o?n.push(o,s):n[n.length-1]<s&&(n[n.length-1]=s)}}(i,n))}if(!0!==i){let e,r;if(!1===i)r=t.changes.invertedDesc,e=A.empty(n.doc.length);else{let n=t.changes.filter(i);e=n.changes,r=n.filtered.mapDesc(n.changes).invertedDesc}t=ep.create(n,e,t.selection&&t.selection.map(r),ef.mapEffects(t.effects,r),t.annotations,t.scrollIntoView)}let r=n.facet(ea);for(let i=r.length-1;i>=0;i--){let o=r[i](t);t=o instanceof ep?o:Array.isArray(o)&&1==o.length&&o[0]instanceof ep?o[0]:e(n,eb(o),!1)}return t}(o):o)}(this,e,!0)}applyTransaction(e){let t,n=this.config,{base:i,compartments:r}=n;for(let t of e.effects)t.is(G.reconfigure)?(n&&(r=new Map,n.compartments.forEach((e,t)=>r.set(t,e)),n=null),r.set(t.value.compartment,t.value.extension)):t.is(ef.reconfigure)?(n=null,i=t.value):t.is(ef.appendConfig)&&(n=null,i=eb(i).concat(t.value));t=n?e.startState.values.slice():new ew(n=ee.resolve(i,r,this),this.doc,this.selection,n.dynamicSlots.map(()=>null),(e,t)=>t.reconfigure(e,this),null).values;let o=e.startState.facet(er)?e.newSelection:e.newSelection.asSingle();new ew(n,e.newDoc,o,t,(t,n)=>n.update(t,e),e)}replaceSelection(e){return"string"==typeof e&&(e=this.toText(e)),this.changeByRange(t=>({changes:{from:t.from,to:t.to,insert:e},range:D.cursor(t.from+e.length)}))}changeByRange(e){let t=this.selection,n=e(t.ranges[0]),i=this.changes(n.changes),r=[n.range],o=eb(n.effects);for(let n=1;n<t.ranges.length;n++){let s=e(t.ranges[n]),a=this.changes(s.changes),l=a.map(i);for(let e=0;e<n;e++)r[e]=r[e].map(l);let c=i.mapDesc(a,!0);r.push(s.range.map(c)),i=i.compose(l),o=ef.mapEffects(o,l).concat(ef.mapEffects(eb(s.effects),c))}return{changes:i,selection:D.create(r,t.mainIndex),effects:o}}changes(e=[]){return e instanceof A?e:A.of(e,this.doc.length,this.facet(ew.lineSeparator))}toText(e){return d.of(e.split(this.facet(ew.lineSeparator)||M))}sliceDoc(e=0,t=this.doc.length){return this.doc.sliceString(e,t,this.lineBreak)}facet(e){let t=this.config.address[e.id];return null==t?e.default:(et(this,t),en(this,t))}toJSON(e){let t={doc:this.sliceDoc(),selection:this.selection.toJSON()};if(e)for(let n in e){let i=e[n];i instanceof J&&null!=this.config.address[i.id]&&(t[n]=i.spec.toJSON(this.field(e[n]),this))}return t}static fromJSON(e,t={},n){if(!e||"string"!=typeof e.doc)throw RangeError("Invalid JSON representation for EditorState");let i=[];if(n){for(let t in n)if(Object.prototype.hasOwnProperty.call(e,t)){let r=n[t],o=e[t];i.push(r.init(e=>r.spec.fromJSON(o,e)))}}return ew.create({doc:e.doc,selection:D.fromJSON(e.selection),extensions:t.extensions?i.concat([t.extensions]):i})}static create(e={}){let t=ee.resolve(e.extensions||[],new Map),n=e.doc instanceof d?e.doc:d.of((e.doc||"").split(t.staticFacet(ew.lineSeparator)||M)),i=e.selection?e.selection instanceof D?e.selection:D.single(e.selection.anchor,e.selection.head):D.single(0);return H(i,n.length),t.staticFacet(er)||(i=i.asSingle()),new ew(t,n,i,t.dynamicSlots.map(()=>null),(e,t)=>t.create(e),null)}get tabSize(){return this.facet(ew.tabSize)}get lineBreak(){return this.facet(ew.lineSeparator)||"\n"}get readOnly(){return this.facet(ec)}phrase(e,...t){for(let t of this.facet(ew.phrases))if(Object.prototype.hasOwnProperty.call(t,e)){e=t[e];break}return t.length&&(e=e.replace(/\$(\$|\d*)/g,(e,n)=>{if("$"==n)return"$";let i=+(n||1);return!i||i>t.length?e:t[i-1]})),e}languageDataAt(e,t,n=-1){let i=[];for(let r of this.facet(ei))for(let o of r(this,t,n))Object.prototype.hasOwnProperty.call(o,e)&&i.push(o[e]);return i}charCategorizer(e){var t;let n=this.languageDataAt("wordChars",e);return t=n.length?n[0]:"",e=>{if(!/\S/.test(e))return ey.Space;if(function(e){if(i)return i.test(e);for(let t=0;t<e.length;t++){let n=e[t];if(/\w/.test(n)||n>"\x80"&&(n.toUpperCase()!=n.toLowerCase()||ex.test(n)))return!0}return!1}(e))return ey.Word;for(let n=0;n<t.length;n++)if(e.indexOf(t[n])>-1)return ey.Word;return ey.Other}}wordAt(e){let{text:t,from:n,length:i}=this.doc.lineAt(e),r=this.charCategorizer(e),o=e-n,s=e-n;for(;o>0;){let e=w(t,o,!1);if(r(t.slice(e,o))!=ey.Word)break;o=e}for(;s<i;){let e=w(t,s);if(r(t.slice(s,e))!=ey.Word)break;s=e}return o==s?null:D.range(o+n,s+n)}}function ek(e,t,n={}){let i={};for(let t of e)for(let e of Object.keys(t)){let r=t[e],o=i[e];if(void 0===o)i[e]=r;else if(o===r||void 0===r);else if(Object.hasOwnProperty.call(n,e))i[e]=n[e](o,r);else throw Error("Config merge conflict for field "+e)}for(let e in t)void 0===i[e]&&(i[e]=t[e]);return i}ew.allowMultipleSelections=er,ew.tabSize=B.define({combine:e=>e.length?e[0]:4}),ew.lineSeparator=eo,ew.readOnly=ec,ew.phrases=B.define({compare(e,t){let n=Object.keys(e),i=Object.keys(t);return n.length==i.length&&n.every(n=>e[n]==t[n])}}),ew.languageData=ei,ew.changeFilter=es,ew.transactionFilter=ea,ew.transactionExtender=el,G.reconfigure=ef.define();class e_{eq(e){return this==e}range(e,t=e){return eM.create(e,t,this)}}function ez(e,t){return e==t||e.constructor==t.constructor&&e.eq(t)}e_.prototype.startSide=e_.prototype.endSide=0,e_.prototype.point=!1,e_.prototype.mapMode=T.TrackDel;class eM{constructor(e,t,n){this.from=e,this.to=t,this.value=n}static create(e,t,n){return new eM(e,t,n)}}function eS(e,t){return e.from-t.from||e.value.startSide-t.value.startSide}class eC{constructor(e,t,n,i){this.from=e,this.to=t,this.value=n,this.maxPoint=i}get length(){return this.to[this.to.length-1]}findIndex(e,t,n,i=0){let r=n?this.to:this.from;for(let o=i,s=r.length;;){if(o==s)return o;let i=o+s>>1,a=r[i]-e||(n?this.value[i].endSide:this.value[i].startSide)-t;if(i==o)return a>=0?o:s;a>=0?s=i:o=i+1}}between(e,t,n,i){for(let r=this.findIndex(t,-1e9,!0),o=this.findIndex(n,1e9,!1,r);r<o;r++)if(!1===i(this.from[r]+e,this.to[r]+e,this.value[r]))return!1}map(e,t){let n=[],i=[],r=[],o=-1,s=-1;for(let a=0;a<this.value.length;a++){let l=this.value[a],c=this.from[a]+e,h=this.to[a]+e,u,d;if(c==h){let e=t.mapPos(c,l.startSide,l.mapMode);if(null==e||(u=d=e,l.startSide!=l.endSide&&(d=t.mapPos(c,l.endSide))<u))continue}else if((u=t.mapPos(c,l.startSide))>(d=t.mapPos(h,l.endSide))||u==d&&l.startSide>0&&l.endSide<=0)continue;0>(d-u||l.endSide-l.startSide)||(o<0&&(o=u),l.point&&(s=Math.max(s,d-u)),n.push(l),i.push(u-o),r.push(d-o))}return{mapped:n.length?new eC(i,r,n,s):null,pos:o}}}class eT{constructor(e,t,n,i){this.chunkPos=e,this.chunk=t,this.nextLayer=n,this.maxPoint=i}static create(e,t,n,i){return new eT(e,t,n,i)}get length(){let e=this.chunk.length-1;return e<0?0:Math.max(this.chunkEnd(e),this.nextLayer.length)}get size(){if(this.isEmpty)return 0;let e=this.nextLayer.size;for(let t of this.chunk)e+=t.value.length;return e}chunkEnd(e){return this.chunkPos[e]+this.chunk[e].length}update(e){let{add:t=[],sort:n=!1,filterFrom:i=0,filterTo:r=this.length}=e,o=e.filter;if(0==t.length&&!o)return this;if(n&&(t=t.slice().sort(eS)),this.isEmpty)return t.length?eT.of(t):this;let s=new eO(this,null,-1).goto(0),a=0,l=[],c=new eE;for(;s.value||a<t.length;)if(a<t.length&&(s.from-t[a].from||s.startSide-t[a].value.startSide)>=0){let e=t[a++];c.addInner(e.from,e.to,e.value)||l.push(e)}else 1==s.rangeIndex&&s.chunkIndex<this.chunk.length&&(a==t.length||this.chunkEnd(s.chunkIndex)<t[a].from)&&(!o||i>this.chunkEnd(s.chunkIndex)||r<this.chunkPos[s.chunkIndex])&&c.addChunk(this.chunkPos[s.chunkIndex],this.chunk[s.chunkIndex])?s.nextChunk():((!o||i>s.to||r<s.from||o(s.from,s.to,s.value))&&!c.addInner(s.from,s.to,s.value)&&l.push(eM.create(s.from,s.to,s.value)),s.next());return c.finishInner(this.nextLayer.isEmpty&&!l.length?eT.empty:this.nextLayer.update({add:l,filter:o,filterFrom:i,filterTo:r}))}map(e){if(e.empty||this.isEmpty)return this;let t=[],n=[],i=-1;for(let r=0;r<this.chunk.length;r++){let o=this.chunkPos[r],s=this.chunk[r],a=e.touchesRange(o,o+s.length);if(!1===a)i=Math.max(i,s.maxPoint),t.push(s),n.push(e.mapPos(o));else if(!0===a){let{mapped:r,pos:a}=s.map(o,e);r&&(i=Math.max(i,r.maxPoint),t.push(r),n.push(a))}}let r=this.nextLayer.map(e);return 0==t.length?r:new eT(n,t,r||eT.empty,i)}between(e,t,n){if(!this.isEmpty){for(let i=0;i<this.chunk.length;i++){let r=this.chunkPos[i],o=this.chunk[i];if(t>=r&&e<=r+o.length&&!1===o.between(r,e-r,t-r,n))return}this.nextLayer.between(e,t,n)}}iter(e=0){return ej.from([this]).goto(e)}get isEmpty(){return this.nextLayer==this}static iter(e,t=0){return ej.from(e).goto(t)}static compare(e,t,n,i,r=-1){let o=e.filter(e=>e.maxPoint>0||!e.isEmpty&&e.maxPoint>=r),s=t.filter(e=>e.maxPoint>0||!e.isEmpty&&e.maxPoint>=r),a=eA(o,s,n),l=new eI(o,a,r),c=new eI(s,a,r);n.iterGaps((e,t,n)=>e$(l,e,c,t,n,i)),n.empty&&0==n.length&&e$(l,0,c,0,0,i)}static eq(e,t,n=0,i){null==i&&(i=999999999);let r=e.filter(e=>!e.isEmpty&&0>t.indexOf(e)),o=t.filter(t=>!t.isEmpty&&0>e.indexOf(t));if(r.length!=o.length)return!1;if(!r.length)return!0;let s=eA(r,o),a=new eI(r,s,0).goto(n),l=new eI(o,s,0).goto(n);for(;;){if(a.to!=l.to||!eN(a.active,l.active)||a.point&&(!l.point||!ez(a.point,l.point)))return!1;if(a.to>i)return!0;a.next(),l.next()}}static spans(e,t,n,i,r=-1){let o=new eI(e,null,r).goto(t),s=t,a=o.openStart;for(;;){let e=Math.min(o.to,n);if(o.point){let n=o.activeForPoint(o.to),r=o.pointFrom<t?n.length+1:o.point.startSide<0?n.length:Math.min(n.length,a);i.point(s,e,o.point,n,r,o.pointRank),a=Math.min(o.openEnd(e),n.length)}else e>s&&(i.span(s,e,o.active,a),a=o.openEnd(e));if(o.to>n)return a+(o.point&&o.to>n?1:0);s=o.to,o.next()}}static of(e,t=!1){let n=new eE;for(let i of e instanceof eM?[e]:t?function(e){if(e.length>1)for(let t=e[0],n=1;n<e.length;n++){let i=e[n];if(eS(t,i)>0)return e.slice().sort(eS);t=i}return e}(e):e)n.add(i.from,i.to,i.value);return n.finish()}static join(e){if(!e.length)return eT.empty;let t=e[e.length-1];for(let n=e.length-2;n>=0;n--)for(let i=e[n];i!=eT.empty;i=i.nextLayer)t=new eT(i.chunkPos,i.chunk,t,Math.max(i.maxPoint,t.maxPoint));return t}}eT.empty=new eT([],[],null,-1),eT.empty.nextLayer=eT.empty;class eE{finishChunk(e){this.chunks.push(new eC(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,e&&(this.from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(e,t,n){this.addInner(e,t,n)||(this.nextLayer||(this.nextLayer=new eE)).add(e,t,n)}addInner(e,t,n){let i=e-this.lastTo||n.startSide-this.last.endSide;if(i<=0&&0>(e-this.lastFrom||n.startSide-this.last.startSide))throw Error("Ranges must be added sorted by `from` position and `startSide`");return!(i<0)&&(250==this.from.length&&this.finishChunk(!0),this.chunkStart<0&&(this.chunkStart=e),this.from.push(e-this.chunkStart),this.to.push(t-this.chunkStart),this.last=n,this.lastFrom=e,this.lastTo=t,this.value.push(n),n.point&&(this.maxPoint=Math.max(this.maxPoint,t-e)),!0)}addChunk(e,t){if(0>(e-this.lastTo||t.value[0].startSide-this.last.endSide))return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,t.maxPoint),this.chunks.push(t),this.chunkPos.push(e);let n=t.value.length-1;return this.last=t.value[n],this.lastFrom=t.from[n]+e,this.lastTo=t.to[n]+e,!0}finish(){return this.finishInner(eT.empty)}finishInner(e){if(this.from.length&&this.finishChunk(!1),0==this.chunks.length)return e;let t=eT.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(e):e,this.setMaxPoint);return this.from=null,t}}function eA(e,t,n){let i=new Map;for(let t of e)for(let e=0;e<t.chunk.length;e++)t.chunk[e].maxPoint<=0&&i.set(t.chunk[e],t.chunkPos[e]);let r=new Set;for(let e of t)for(let t=0;t<e.chunk.length;t++){let o=i.get(e.chunk[t]);null==o||(n?n.mapPos(o):o)!=e.chunkPos[t]||(null==n?void 0:n.touchesRange(o,o+e.chunk[t].length))||r.add(e.chunk[t])}return r}class eO{constructor(e,t,n,i=0){this.layer=e,this.skip=t,this.minPoint=n,this.rank=i}get startSide(){return this.value?this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(e,t=-1e9){return this.chunkIndex=this.rangeIndex=0,this.gotoInner(e,t,!1),this}gotoInner(e,t,n){for(;this.chunkIndex<this.layer.chunk.length;){let t=this.layer.chunk[this.chunkIndex];if(!(this.skip&&this.skip.has(t)||this.layer.chunkEnd(this.chunkIndex)<e||t.maxPoint<this.minPoint))break;this.chunkIndex++,n=!1}if(this.chunkIndex<this.layer.chunk.length){let i=this.layer.chunk[this.chunkIndex].findIndex(e-this.layer.chunkPos[this.chunkIndex],t,!0);(!n||this.rangeIndex<i)&&this.setRangeIndex(i)}this.next()}forward(e,t){0>(this.to-e||this.endSide-t)&&this.gotoInner(e,t,!0)}next(){for(;;){if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.value=null;break}{let e=this.layer.chunkPos[this.chunkIndex],t=this.layer.chunk[this.chunkIndex],n=e+t.from[this.rangeIndex];if(this.from=n,this.to=e+t.to[this.rangeIndex],this.value=t.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}}setRangeIndex(e){if(e==this.layer.chunk[this.chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=e}nextChunk(){this.chunkIndex++,this.rangeIndex=0,this.next()}compare(e){return this.from-e.from||this.startSide-e.startSide||this.rank-e.rank||this.to-e.to||this.endSide-e.endSide}}class ej{constructor(e){this.heap=e}static from(e,t=null,n=-1){let i=[];for(let r=0;r<e.length;r++)for(let o=e[r];!o.isEmpty;o=o.nextLayer)o.maxPoint>=n&&i.push(new eO(o,t,n,r));return 1==i.length?i[0]:new ej(i)}get startSide(){return this.value?this.value.startSide:0}goto(e,t=-1e9){for(let n of this.heap)n.goto(e,t);for(let e=this.heap.length>>1;e>=0;e--)eP(this.heap,e);return this.next(),this}forward(e,t){for(let n of this.heap)n.forward(e,t);for(let e=this.heap.length>>1;e>=0;e--)eP(this.heap,e);0>(this.to-e||this.value.endSide-t)&&this.next()}next(){if(0==this.heap.length)this.from=this.to=1e9,this.value=null,this.rank=-1;else{let e=this.heap[0];this.from=e.from,this.to=e.to,this.value=e.value,this.rank=e.rank,e.value&&e.next(),eP(this.heap,0)}}}function eP(e,t){for(let n=e[t];;){let i=(t<<1)+1;if(i>=e.length)break;let r=e[i];if(i+1<e.length&&r.compare(e[i+1])>=0&&(r=e[i+1],i++),0>n.compare(r))break;e[i]=n,e[t]=r,t=i}}class eI{constructor(e,t,n){this.minPoint=n,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=ej.from(e,t,n)}goto(e,t=-1e9){return this.cursor.goto(e,t),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=e,this.endSide=t,this.openStart=-1,this.next(),this}forward(e,t){for(;this.minActive>-1&&0>(this.activeTo[this.minActive]-e||this.active[this.minActive].endSide-t);)this.removeActive(this.minActive);this.cursor.forward(e,t)}removeActive(e){eL(this.active,e),eL(this.activeTo,e),eL(this.activeRank,e),this.minActive=eH(this.active,this.activeTo)}addActive(e){let t=0,{value:n,to:i,rank:r}=this.cursor;for(;t<this.activeRank.length&&(r-this.activeRank[t]||i-this.activeTo[t])>0;)t++;eD(this.active,t,n),eD(this.activeTo,t,i),eD(this.activeRank,t,r),e&&eD(e,t,this.cursor.from),this.minActive=eH(this.active,this.activeTo)}next(){let e=this.to,t=this.point;this.point=null;let n=this.openStart<0?[]:null;for(;;){let i=this.minActive;if(i>-1&&0>(this.activeTo[i]-this.cursor.from||this.active[i].endSide-this.cursor.startSide)){if(this.activeTo[i]>e){this.to=this.activeTo[i],this.endSide=this.active[i].endSide;break}this.removeActive(i),n&&eL(n,i)}else if(this.cursor.value){if(this.cursor.from>e){this.to=this.cursor.from,this.endSide=this.cursor.startSide;break}{let e=this.cursor.value;if(e.point){if(t&&this.cursor.to==this.to&&this.cursor.from<this.cursor.to)this.cursor.next();else{this.point=e,this.pointFrom=this.cursor.from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=e.endSide,this.cursor.next(),this.forward(this.to,this.endSide);break}}else this.addActive(n),this.cursor.next()}}else{this.to=this.endSide=1e9;break}}if(n){this.openStart=0;for(let t=n.length-1;t>=0&&n[t]<e;t--)this.openStart++}}activeForPoint(e){if(!this.active.length)return this.active;let t=[];for(let n=this.active.length-1;n>=0&&!(this.activeRank[n]<this.pointRank);n--)(this.activeTo[n]>e||this.activeTo[n]==e&&this.active[n].endSide>=this.point.endSide)&&t.push(this.active[n]);return t.reverse()}openEnd(e){let t=0;for(let n=this.activeTo.length-1;n>=0&&this.activeTo[n]>e;n--)t++;return t}}function e$(e,t,n,i,r,o){e.goto(t),n.goto(i);let s=i+r,a=i,l=i-t,c=!!o.boundChange;for(let t=!1;;){let i=e.to+l-n.to,r=i||e.endSide-n.endSide,h=r<0?e.to+l:n.to,u=Math.min(h,s);if(e.point||n.point?(e.point&&n.point&&ez(e.point,n.point)&&eN(e.activeForPoint(e.to),n.activeForPoint(n.to))||o.comparePoint(a,u,e.point,n.point),t=!1):(t&&o.boundChange(a),u>a&&!eN(e.active,n.active)&&o.compareRange(a,u,e.active,n.active),c&&u<s&&(i||e.openEnd(h)!=n.openEnd(h))&&(t=!0)),h>s)break;a=h,r<=0&&e.next(),r>=0&&n.next()}}function eN(e,t){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!=t[n]&&!ez(e[n],t[n]))return!1;return!0}function eL(e,t){for(let n=t,i=e.length-1;n<i;n++)e[n]=e[n+1];e.pop()}function eD(e,t,n){for(let n=e.length-1;n>=t;n--)e[n+1]=e[n];e[t]=n}function eH(e,t){let n=-1,i=1e9;for(let r=0;r<t.length;r++)0>(t[r]-i||e[r].endSide-e[n].endSide)&&(n=r,i=t[r]);return n}function eR(e,t,n=e.length){let i=0;for(let r=0;r<n&&r<e.length;)9==e.charCodeAt(r)?(i+=t-i%t,r++):(i++,r=w(e,r));return i}function eB(e,t,n,i){for(let i=0,r=0;;){if(r>=t)return i;if(i==e.length)break;r+=9==e.charCodeAt(i)?n-r%n:1,i=w(e,i)}return!0===i?-1:e.length}},98495:function(e,t,n){"use strict";var i,r;n.d(t,{Jq:function(){return u},L3:function(){return o},Lj:function(){return d},_b:function(){return I},i9:function(){return P},md:function(){return l},mp:function(){return m},vj:function(){return i}});let o=1024,s=0;class a{constructor(e,t){this.from=e,this.to=t}}class l{constructor(e={}){this.id=s++,this.perNode=!!e.perNode,this.deserialize=e.deserialize||(()=>{throw Error("This node type doesn't define a deserialize function")}),this.combine=e.combine||null}add(e){if(this.perNode)throw RangeError("Can't add per-node props to node types");return"function"!=typeof e&&(e=u.match(e)),t=>{let n=e(t);return void 0===n?null:[this,n]}}}l.closedBy=new l({deserialize:e=>e.split(" ")}),l.openedBy=new l({deserialize:e=>e.split(" ")}),l.group=new l({deserialize:e=>e.split(" ")}),l.isolate=new l({deserialize:e=>{if(e&&"rtl"!=e&&"ltr"!=e&&"auto"!=e)throw RangeError("Invalid value for isolate: "+e);return e||"auto"}}),l.contextHash=new l({perNode:!0}),l.lookAhead=new l({perNode:!0}),l.mounted=new l({perNode:!0});class c{constructor(e,t,n,i=!1){this.tree=e,this.overlay=t,this.parser=n,this.bracketed=i}static get(e){return e&&e.props&&e.props[l.mounted.id]}}let h=Object.create(null);class u{constructor(e,t,n,i=0){this.name=e,this.props=t,this.id=n,this.flags=i}static define(e){let t=e.props&&e.props.length?Object.create(null):h,n=(e.top?1:0)|(e.skipped?2:0)|(e.error?4:0)|(null==e.name?8:0),i=new u(e.name||"",t,e.id,n);if(e.props){for(let n of e.props)if(Array.isArray(n)||(n=n(i)),n){if(n[0].perNode)throw RangeError("Can't store a per-node prop on a node type");t[n[0].id]=n[1]}}return i}prop(e){return this.props[e.id]}get isTop(){return(1&this.flags)>0}get isSkipped(){return(2&this.flags)>0}get isError(){return(4&this.flags)>0}get isAnonymous(){return(8&this.flags)>0}is(e){if("string"==typeof e){if(this.name==e)return!0;let t=this.prop(l.group);return!!t&&t.indexOf(e)>-1}return this.id==e}static match(e){let t=Object.create(null);for(let n in e)for(let i of n.split(" "))t[i]=e[n];return e=>{for(let n=e.prop(l.group),i=-1;i<(n?n.length:0);i++){let r=t[i<0?e.name:n[i]];if(r)return r}}}}u.none=new u("",Object.create(null),0,8);class d{constructor(e){this.types=e;for(let t=0;t<e.length;t++)if(e[t].id!=t)throw RangeError("Node type ids should correspond to array positions when creating a node set")}extend(...e){let t=[];for(let n of this.types){let i=null;for(let t of e){let e=t(n);if(e){i||(i=Object.assign({},n.props));let t=e[1],r=e[0];r.combine&&r.id in i&&(t=r.combine(i[r.id],t)),i[r.id]=t}}t.push(i?new u(n.name,i,n.id,n.flags):n)}return new d(t)}}let f=new WeakMap,p=new WeakMap;(r=i||(i={}))[r.ExcludeBuffers=1]="ExcludeBuffers",r[r.IncludeAnonymous=2]="IncludeAnonymous",r[r.IgnoreMounts=4]="IgnoreMounts",r[r.IgnoreOverlays=8]="IgnoreOverlays",r[r.EnterBracketed=16]="EnterBracketed";class m{constructor(e,t,n,i,r){if(this.type=e,this.children=t,this.positions=n,this.length=i,this.props=null,r&&r.length)for(let[e,t]of(this.props=Object.create(null),r))this.props["number"==typeof e?e:e.id]=t}toString(){let e=c.get(this);if(e&&!e.overlay)return e.tree.toString();let t="";for(let e of this.children){let n=e.toString();n&&(t&&(t+=","),t+=n)}return this.type.name?(/\W/.test(this.type.name)&&!this.type.isError?JSON.stringify(this.type.name):this.type.name)+(t.length?"("+t+")":""):t}cursor(e=0){return new T(this.topNode,e)}cursorAt(e,t=0,n=0){let i=new T(f.get(this)||this.topNode);return i.moveTo(e,t),f.set(this,i._tree),i}get topNode(){return new w(this,0,0,null)}resolve(e,t=0){let n=y(f.get(this)||this.topNode,e,t,!1);return f.set(this,n),n}resolveInner(e,t=0){let n=y(p.get(this)||this.topNode,e,t,!0);return p.set(this,n),n}resolveStack(e,t=0){return function(e,t,n){let i=e.resolveInner(t,n),r=null;for(let e=i instanceof w?i:i.context.parent;e;e=e.parent)if(e.index<0){let o=e.parent;(r||(r=[i])).push(o.resolve(t,n)),e=o}else{let o=c.get(e.tree);if(o&&o.overlay&&o.overlay[0].from<=t&&o.overlay[o.overlay.length-1].to>=t){let s=new w(o.tree,o.overlay[0].from+e.from,-1,e);(r||(r=[i])).push(y(s,t,n,!1))}}return r?S(r):i}(this,e,t)}iterate(e){let{enter:t,leave:n,from:r=0,to:o=this.length}=e,s=e.mode||0,a=(s&i.IncludeAnonymous)>0;for(let e=this.cursor(s|i.IncludeAnonymous);;){let i=!1;if(e.from<=o&&e.to>=r&&(!a&&e.type.isAnonymous||!1!==t(e))){if(e.firstChild())continue;i=!0}for(;i&&n&&(a||!e.type.isAnonymous)&&n(e),!e.nextSibling();){if(!e.parent())return;i=!0}}}prop(e){return e.perNode?this.props?this.props[e.id]:void 0:this.type.prop(e)}get propValues(){let e=[];if(this.props)for(let t in this.props)e.push([+t,this.props[t]]);return e}balance(e={}){return this.children.length<=8?this:j(u.none,this.children,this.positions,0,this.children.length,0,this.length,(e,t,n)=>new m(this.type,e,t,n,this.propValues),e.makeTree||((e,t,n)=>new m(u.none,e,t,n)))}static build(e){return function(e){var t;let{buffer:n,nodeSet:i,maxBufferLength:r=o,reused:s=[],minRepeatType:a=i.types.length}=e,c=Array.isArray(n)?new g(n,n.length):n,h=i.types,u=0,d=0;function f(e,t,n,r,o,s,a,l,c){let h=[],u=[];for(;e.length>r;)h.push(e.pop()),u.push(t.pop()+n-o);e.push(p(i.types[a],h,u,s-o,l-s,c)),t.push(o-n)}function p(e,t,n,i,r,o,s){if(o){let e=[l.contextHash,o];s=s?[e].concat(s):[e]}if(r>25){let e=[l.lookAhead,r];s=s?[e].concat(s):[e]}return new m(e,t,n,i,s)}let b=[],y=[];for(;c.pos>0;)!function e(t,n,o,g,b,y){let{id:x,start:w,end:k,size:_}=c,z=d,M=u;if(_<0){if(c.next(),-1==_){let e=s[x];o.push(e),g.push(w-t);return}if(-3==_){u=x;return}if(-4==_){d=x;return}throw RangeError(`Unrecognized record size: ${_}`)}let S=h[x],C,T,E=w-t;if(k-w<=r&&(T=function(e,t){let n=c.fork(),i=0,o=0,s=0,l=n.end-r,h={size:0,start:0,skip:0};e:for(let r=n.pos-e;n.pos>r;){let e=n.size;if(n.id==t&&e>=0){h.size=i,h.start=o,h.skip=s,s+=4,i+=4,n.next();continue}let c=n.pos-e;if(e<0||c<r||n.start<l)break;let u=n.id>=a?4:0,d=n.start;for(n.next();n.pos>c;){if(n.size<0){if(-3==n.size||-4==n.size)u+=4;else break e}else n.id>=a&&(u+=4);n.next()}o=d,i+=e,s+=u}return(t<0||i==e)&&(h.size=i,h.start=o,h.skip=s),h.size>4?h:void 0}(c.pos-n,b))){let e=new Uint16Array(T.size-T.skip),n=c.pos-T.size,r=e.length;for(;c.pos>n;)r=function e(t,n,i){let{id:r,start:o,end:s,size:l}=c;if(c.next(),l>=0&&r<a){let a=i;if(l>4){let r=c.pos-(l-4);for(;c.pos>r;)i=e(t,n,i)}n[--i]=a,n[--i]=s-t,n[--i]=o-t,n[--i]=r}else -3==l?u=r:-4==l&&(d=r);return i}(T.start,e,r);C=new v(e,k-T.start,i),E=T.start-t}else{let t=c.pos-_;c.next();let n=[],o=[],s=x>=a?x:-1,h=0,u=k;for(;c.pos>t;)s>=0&&c.id==s&&c.size>=0?(c.end<=u-r&&(f(n,o,w,h,c.end,u,s,z,M),h=n.length,u=c.end),c.next()):y>2500?function(e,t,n,o){let s=[],a=0,l=-1;for(;c.pos>t;){let{id:e,start:t,end:n,size:i}=c;if(i>4)c.next();else if(l>-1&&t<l)break;else l<0&&(l=n-r),s.push(e,t,n),a++,c.next()}if(a){let t=new Uint16Array(4*a),r=s[s.length-2];for(let e=s.length-3,n=0;e>=0;e-=3)t[n++]=s[e],t[n++]=s[e+1]-r,t[n++]=s[e+2]-r,t[n++]=n;n.push(new v(t,s[2]-r,i)),o.push(r-e)}}(w,t,n,o):e(w,t,n,o,s,y+1);if(s>=0&&h>0&&h<n.length&&f(n,o,w,h,w,u,s,z,M),n.reverse(),o.reverse(),s>-1&&h>0){let e=function(e,t){return(n,i,r)=>{let o=0,s=n.length-1,a,c;if(s>=0&&(a=n[s])instanceof m){if(!s&&a.type==e&&a.length==r)return a;(c=a.prop(l.lookAhead))&&(o=i[s]+a.length+c)}return p(e,n,i,r,o,t)}}(S,M);C=j(S,n,o,0,n.length,0,k-w,e,e)}else C=p(S,n,o,k-w,z-k,M)}o.push(C),g.push(E)}(e.start||0,e.bufferStart||0,b,y,-1,0);let x=null!==(t=e.length)&&void 0!==t?t:b.length?y[0]+b[0].length:0;return new m(h[e.topID],b.reverse(),y.reverse(),x)}(e)}}m.empty=new m(u.none,[],[],0);class g{constructor(e,t){this.buffer=e,this.index=t}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}get pos(){return this.index}next(){this.index-=4}fork(){return new g(this.buffer,this.index)}}class v{constructor(e,t,n){this.buffer=e,this.length=t,this.set=n}get type(){return u.none}toString(){let e=[];for(let t=0;t<this.buffer.length;)e.push(this.childString(t)),t=this.buffer[t+3];return e.join(",")}childString(e){let t=this.buffer[e],n=this.buffer[e+3],i=this.set.types[t],r=i.name;if(/\W/.test(r)&&!i.isError&&(r=JSON.stringify(r)),n==(e+=4))return r;let o=[];for(;e<n;)o.push(this.childString(e)),e=this.buffer[e+3];return r+"("+o.join(",")+")"}findChild(e,t,n,i,r){let{buffer:o}=this,s=-1;for(let a=e;a!=t&&(!b(r,i,o[a+1],o[a+2])||(s=a,!(n>0)));a=o[a+3]);return s}slice(e,t,n){let i=this.buffer,r=new Uint16Array(t-e),o=0;for(let s=e,a=0;s<t;){r[a++]=i[s++],r[a++]=i[s++]-n;let t=r[a++]=i[s++]-n;r[a++]=i[s++]-e,o=Math.max(o,t)}return new v(r,o,this.set)}}function b(e,t,n,i){switch(e){case -2:return n<t;case -1:return i>=t&&n<t;case 0:return n<t&&i>t;case 1:return n<=t&&i>t;case 2:return i>t;case 4:return!0}}function y(e,t,n,r){for(var o;e.from==e.to||(n<1?e.from>=t:e.from>t)||(n>-1?e.to<=t:e.to<t);){let t=!r&&e instanceof w&&e.index<0?null:e.parent;if(!t)return e;e=t}let s=r?0:i.IgnoreOverlays;if(r)for(let i=e,r=i.parent;r;r=(i=r).parent)i instanceof w&&i.index<0&&(null===(o=r.enter(t,n,s))||void 0===o?void 0:o.from)!=i.from&&(e=r);for(;;){let i=e.enter(t,n,s);if(!i)return e;e=i}}class x{cursor(e=0){return new T(this,e)}getChild(e,t=null,n=null){let i=k(this,e,t,n);return i.length?i[0]:null}getChildren(e,t=null,n=null){return k(this,e,t,n)}resolve(e,t=0){return y(this,e,t,!1)}resolveInner(e,t=0){return y(this,e,t,!0)}matchContext(e){return _(this.parent,e)}enterUnfinishedNodesBefore(e){let t=this.childBefore(e),n=this;for(;t;){let e=t.lastChild;if(!e||e.to!=t.to)break;e.type.isError&&e.from==e.to?(n=t,t=e.prevSibling):t=e}return n}get node(){return this}get next(){return this.parent}}class w extends x{constructor(e,t,n,i){super(),this._tree=e,this.from=t,this.index=n,this._parent=i}get type(){return this._tree.type}get name(){return this._tree.type.name}get to(){return this.from+this._tree.length}nextChild(e,t,n,r,o=0){for(let s=this;;){for(let{children:a,positions:l}=s._tree,h=t>0?a.length:-1;e!=h;e+=t){let h=a[e],u=l[e]+s.from,d;if(o&i.EnterBracketed&&h instanceof m&&(d=c.get(h))&&!d.overlay&&d.bracketed&&n>=u&&n<=u+h.length||b(r,n,u,u+h.length)){if(h instanceof v){if(o&i.ExcludeBuffers)continue;let a=h.findChild(0,h.buffer.length,t,n-u,r);if(a>-1)return new M(new z(s,h,e,u),null,a)}else if(o&i.IncludeAnonymous||!h.type.isAnonymous||E(h)){let a;if(!(o&i.IgnoreMounts)&&(a=c.get(h))&&!a.overlay)return new w(a.tree,u,e,s);let l=new w(h,u,e,s);return o&i.IncludeAnonymous||!l.type.isAnonymous?l:l.nextChild(t<0?h.children.length-1:0,t,n,r,o)}}}if(o&i.IncludeAnonymous||!s.type.isAnonymous||(e=s.index>=0?s.index+t:t<0?-1:s._parent._tree.children.length,!(s=s._parent)))return null}}get firstChild(){return this.nextChild(0,1,0,4)}get lastChild(){return this.nextChild(this._tree.children.length-1,-1,0,4)}childAfter(e){return this.nextChild(0,1,e,2)}childBefore(e){return this.nextChild(this._tree.children.length-1,-1,e,-2)}prop(e){return this._tree.prop(e)}enter(e,t,n=0){let r;if(!(n&i.IgnoreOverlays)&&(r=c.get(this._tree))&&r.overlay){let o=e-this.from,s=n&i.EnterBracketed&&r.bracketed;for(let{from:e,to:n}of r.overlay)if((t>0||s?e<=o:e<o)&&(t<0||s?n>=o:n>o))return new w(r.tree,r.overlay[0].from+this.from,-1,this)}return this.nextChild(0,1,e,t,n)}nextSignificantParent(){let e=this;for(;e.type.isAnonymous&&e._parent;)e=e._parent;return e}get parent(){return this._parent?this._parent.nextSignificantParent():null}get nextSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index+1,1,0,4):null}get prevSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index-1,-1,0,4):null}get tree(){return this._tree}toTree(){return this._tree}toString(){return this._tree.toString()}}function k(e,t,n,i){let r=e.cursor(),o=[];if(!r.firstChild())return o;if(null!=n){for(let e=!1;!e;)if(e=r.type.is(n),!r.nextSibling())return o}for(;;){if(null!=i&&r.type.is(i))return o;if(r.type.is(t)&&o.push(r.node),!r.nextSibling())return null==i?o:[]}}function _(e,t,n=t.length-1){for(let i=e;n>=0;i=i.parent){if(!i)return!1;if(!i.type.isAnonymous){if(t[n]&&t[n]!=i.name)return!1;n--}}return!0}class z{constructor(e,t,n,i){this.parent=e,this.buffer=t,this.index=n,this.start=i}}class M extends x{get name(){return this.type.name}get from(){return this.context.start+this.context.buffer.buffer[this.index+1]}get to(){return this.context.start+this.context.buffer.buffer[this.index+2]}constructor(e,t,n){super(),this.context=e,this._parent=t,this.index=n,this.type=e.buffer.set.types[e.buffer.buffer[n]]}child(e,t,n){let{buffer:i}=this.context,r=i.findChild(this.index+4,i.buffer[this.index+3],e,t-this.context.start,n);return r<0?null:new M(this.context,this,r)}get firstChild(){return this.child(1,0,4)}get lastChild(){return this.child(-1,0,4)}childAfter(e){return this.child(1,e,2)}childBefore(e){return this.child(-1,e,-2)}prop(e){return this.type.prop(e)}enter(e,t,n=0){if(n&i.ExcludeBuffers)return null;let{buffer:r}=this.context,o=r.findChild(this.index+4,r.buffer[this.index+3],t>0?1:-1,e-this.context.start,t);return o<0?null:new M(this.context,this,o)}get parent(){return this._parent||this.context.parent.nextSignificantParent()}externalSibling(e){return this._parent?null:this.context.parent.nextChild(this.context.index+e,e,0,4)}get nextSibling(){let{buffer:e}=this.context,t=e.buffer[this.index+3];return t<(this._parent?e.buffer[this._parent.index+3]:e.buffer.length)?new M(this.context,this._parent,t):this.externalSibling(1)}get prevSibling(){let{buffer:e}=this.context,t=this._parent?this._parent.index+4:0;return this.index==t?this.externalSibling(-1):new M(this.context,this._parent,e.findChild(t,this.index,-1,0,4))}get tree(){return null}toTree(){let e=[],t=[],{buffer:n}=this.context,i=this.index+4,r=n.buffer[this.index+3];if(r>i){let o=n.buffer[this.index+1];e.push(n.slice(i,r,o)),t.push(0)}return new m(this.type,e,t,this.to-this.from)}toString(){return this.context.buffer.childString(this.index)}}function S(e){if(!e.length)return null;let t=0,n=e[0];for(let i=1;i<e.length;i++){let r=e[i];(r.from>n.from||r.to<n.to)&&(n=r,t=i)}let i=n instanceof w&&n.index<0?null:n.parent,r=e.slice();return i?r[t]=i:r.splice(t,1),new C(r,n)}class C{constructor(e,t){this.heads=e,this.node=t}get next(){return S(this.heads)}}class T{get name(){return this.type.name}constructor(e,t=0){if(this.buffer=null,this.stack=[],this.index=0,this.bufferNode=null,this.mode=t&~i.EnterBracketed,e instanceof w)this.yieldNode(e);else{this._tree=e.context.parent,this.buffer=e.context;for(let t=e._parent;t;t=t._parent)this.stack.unshift(t.index);this.bufferNode=e,this.yieldBuf(e.index)}}yieldNode(e){return!!e&&(this._tree=e,this.type=e.type,this.from=e.from,this.to=e.to,!0)}yieldBuf(e,t){this.index=e;let{start:n,buffer:i}=this.buffer;return this.type=t||i.set.types[i.buffer[e]],this.from=n+i.buffer[e+1],this.to=n+i.buffer[e+2],!0}yield(e){return!!e&&(e instanceof w?(this.buffer=null,this.yieldNode(e)):(this.buffer=e.context,this.yieldBuf(e.index,e.type)))}toString(){return this.buffer?this.buffer.buffer.childString(this.index):this._tree.toString()}enterChild(e,t,n){if(!this.buffer)return this.yield(this._tree.nextChild(e<0?this._tree._tree.children.length-1:0,e,t,n,this.mode));let{buffer:i}=this.buffer,r=i.findChild(this.index+4,i.buffer[this.index+3],e,t-this.buffer.start,n);return!(r<0)&&(this.stack.push(this.index),this.yieldBuf(r))}firstChild(){return this.enterChild(1,0,4)}lastChild(){return this.enterChild(-1,0,4)}childAfter(e){return this.enterChild(1,e,2)}childBefore(e){return this.enterChild(-1,e,-2)}enter(e,t,n=this.mode){return this.buffer?!(n&i.ExcludeBuffers)&&this.enterChild(1,e,t):this.yield(this._tree.enter(e,t,n))}parent(){if(!this.buffer)return this.yieldNode(this.mode&i.IncludeAnonymous?this._tree._parent:this._tree.parent);if(this.stack.length)return this.yieldBuf(this.stack.pop());let e=this.mode&i.IncludeAnonymous?this.buffer.parent:this.buffer.parent.nextSignificantParent();return this.buffer=null,this.yieldNode(e)}sibling(e){if(!this.buffer)return!!this._tree._parent&&this.yield(this._tree.index<0?null:this._tree._parent.nextChild(this._tree.index+e,e,0,4,this.mode));let{buffer:t}=this.buffer,n=this.stack.length-1;if(e<0){let e=n<0?0:this.stack[n]+4;if(this.index!=e)return this.yieldBuf(t.findChild(e,this.index,-1,0,4))}else{let e=t.buffer[this.index+3];if(e<(n<0?t.buffer.length:t.buffer[this.stack[n]+3]))return this.yieldBuf(e)}return n<0&&this.yield(this.buffer.parent.nextChild(this.buffer.index+e,e,0,4,this.mode))}nextSibling(){return this.sibling(1)}prevSibling(){return this.sibling(-1)}atLastNode(e){let t,n,{buffer:r}=this;if(r){if(e>0){if(this.index<r.buffer.buffer.length)return!1}else for(let e=0;e<this.index;e++)if(r.buffer.buffer[e+3]<this.index)return!1;({index:t,parent:n}=r)}else({index:t,_parent:n}=this._tree);for(;n;{index:t,_parent:n}=n)if(t>-1)for(let r=t+e,o=e<0?-1:n._tree.children.length;r!=o;r+=e){let e=n._tree.children[r];if(this.mode&i.IncludeAnonymous||e instanceof v||!e.type.isAnonymous||E(e))return!1}return!0}move(e,t){if(t&&this.enterChild(e,0,4))return!0;for(;;){if(this.sibling(e))return!0;if(this.atLastNode(e)||!this.parent())return!1}}next(e=!0){return this.move(1,e)}prev(e=!0){return this.move(-1,e)}moveTo(e,t=0){for(;(this.from==this.to||(t<1?this.from>=e:this.from>e)||(t>-1?this.to<=e:this.to<e))&&this.parent(););for(;this.enterChild(1,e,t););return this}get node(){if(!this.buffer)return this._tree;let e=this.bufferNode,t=null,n=0;if(e&&e.context==this.buffer)e:for(let i=this.index,r=this.stack.length;r>=0;){for(let o=e;o;o=o._parent)if(o.index==i){if(i==this.index)return o;t=o,n=r+1;break e}i=this.stack[--r]}for(let e=n;e<this.stack.length;e++)t=new M(this.buffer,t,this.stack[e]);return this.bufferNode=new M(this.buffer,t,this.index)}get tree(){return this.buffer?null:this._tree._tree}iterate(e,t){for(let n=0;;){let i=!1;if(this.type.isAnonymous||!1!==e(this)){if(this.firstChild()){n++;continue}this.type.isAnonymous||(i=!0)}for(;;){if(i&&t&&t(this),i=this.type.isAnonymous,!n)return;if(this.nextSibling())break;this.parent(),n--,i=!0}}}matchContext(e){if(!this.buffer)return _(this.node.parent,e);let{buffer:t}=this.buffer,{types:n}=t.set;for(let i=e.length-1,r=this.stack.length-1;i>=0;r--){if(r<0)return _(this._tree,e,i);let o=n[t.buffer[this.stack[r]]];if(!o.isAnonymous){if(e[i]&&e[i]!=o.name)return!1;i--}}return!0}}function E(e){return e.children.some(e=>e instanceof v||!e.type.isAnonymous||E(e))}let A=new WeakMap;function O(e,t){if(!e.isAnonymous||t instanceof v||t.type!=e)return 1;let n=A.get(t);if(null==n){for(let i of(n=1,t.children)){if(i.type!=e||!(i instanceof m)){n=1;break}n+=O(e,i)}A.set(t,n)}return n}function j(e,t,n,i,r,o,s,a,l){let c=0;for(let n=i;n<r;n++)c+=O(e,t[n]);let h=Math.ceil(1.5*c/8),u=[],d=[];return!function t(n,i,r,s,a){for(let c=r;c<s;){let r=c,f=i[c],p=O(e,n[c]);for(c++;c<s;c++){let t=O(e,n[c]);if(p+t>=h)break;p+=t}if(c==r+1){if(p>h){let e=n[r];t(e.children,e.positions,0,e.children.length,i[r]+a);continue}u.push(n[r])}else{let t=i[c-1]+n[c-1].length-f;u.push(j(e,n,i,r,c,f,t,null,l))}d.push(f+a-o)}}(t,n,i,r,0),(a||l)(u,d,s)}class P{constructor(e,t,n,i,r=!1,o=!1){this.from=e,this.to=t,this.tree=n,this.offset=i,this.open=(r?1:0)|(o?2:0)}get openStart(){return(1&this.open)>0}get openEnd(){return(2&this.open)>0}static addTree(e,t=[],n=!1){let i=[new P(0,e.length,e,0,!1,n)];for(let n of t)n.to>e.length&&i.push(n);return i}static applyChanges(e,t,n=128){if(!t.length)return e;let i=[],r=1,o=e.length?e[0]:null;for(let s=0,a=0,l=0;;s++){let c=s<t.length?t[s]:null,h=c?c.fromA:1e9;if(h-a>=n)for(;o&&o.from<h;){let t=o;if(a>=t.from||h<=t.to||l){let e=Math.max(t.from,a)-l,n=Math.min(t.to,h)-l;t=e>=n?null:new P(e,n,t.tree,t.offset+l,s>0,!!c)}if(t&&i.push(t),o.to>h)break;o=r<e.length?e[r++]:null}if(!c)break;a=c.toA,l=c.toA-c.toB}return i}}class I{startParse(e,t,n){return"string"==typeof e&&(e=new $(e)),n=n?n.length?n.map(e=>new a(e.from,e.to)):[new a(0,0)]:[new a(0,e.length)],this.createParse(e,t||[],n)}parse(e,t,n){let i=this.startParse(e,t,n);for(;;){let e=i.advance();if(e)return e}}}class ${constructor(e){this.string=e}get length(){return this.string.length}chunk(e){return this.string.slice(e)}get lineChunks(){return!1}read(e,t){return this.string.slice(e,t)}}new l({perNode:!0})},12981:function(e,t,n){"use strict";n.d(t,{Gv:function(){return l},QR:function(){return u},bW:function(){return d},pJ:function(){return E}});var i=n(98495);let r=0;class o{constructor(e,t,n,i){this.name=e,this.set=t,this.base=n,this.modified=i,this.id=r++}toString(){let{name:e}=this;for(let t of this.modified)t.name&&(e=`${t.name}(${e})`);return e}static define(e,t){if(e instanceof o&&(t=e),null==t?void 0:t.base)throw Error("Can not derive from a modified tag");let n=new o("string"==typeof e?e:"?",[],null,[]);if(n.set.push(n),t)for(let e of t.set)n.set.push(e);return n}static defineModifier(e){let t=new a(e);return e=>e.modified.indexOf(t)>-1?e:a.get(e.base||e,e.modified.concat(t).sort((e,t)=>e.id-t.id))}}let s=0;class a{constructor(e){this.name=e,this.instances=[],this.id=s++}static get(e,t){if(!t.length)return e;let n=t[0].instances.find(n=>{var i;return n.base==e&&(i=n.modified,t.length==i.length&&t.every((e,t)=>e==i[t]))});if(n)return n;let i=[],r=new o(e.name,i,e,t);for(let e of t)e.instances.push(r);let s=function(e){let t=[[]];for(let n=0;n<e.length;n++)for(let i=0,r=t.length;i<r;i++)t.push(t[i].concat(e[n]));return t.sort((e,t)=>t.length-e.length)}(t);for(let t of e.set)if(!t.modified.length)for(let e of s)i.push(a.get(t,e));return r}}function l(e){let t=Object.create(null);for(let n in e){let i=e[n];for(let e of(Array.isArray(i)||(i=[i]),n.split(" ")))if(e){let n=[],r=2,o=e;for(let t=0;;){if("..."==o&&t>0&&t+3==e.length){r=1;break}let i=/^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(o);if(!i)throw RangeError("Invalid path: "+e);if(n.push("*"==i[0]?"":'"'==i[0][0]?JSON.parse(i[0]):i[0]),(t+=i[0].length)==e.length)break;let s=e[t++];if(t==e.length&&"!"==s){r=0;break}if("/"!=s)throw RangeError("Invalid path: "+e);o=e.slice(t)}let s=n.length-1,a=n[s];if(!a)throw RangeError("Invalid path: "+e);let l=new h(i,r,s>0?n.slice(0,s):null);t[a]=l.sort(t[a])}}return c.add(t)}let c=new i.md({combine(e,t){let n,i,r;for(;e||t;){if(!e||t&&e.depth>=t.depth?(r=t,t=t.next):(r=e,e=e.next),n&&n.mode==r.mode&&!r.context&&!n.context)continue;let o=new h(r.tags,r.mode,r.context);n?n.next=o:i=o,n=o}return i}});class h{constructor(e,t,n,i){this.tags=e,this.mode=t,this.context=n,this.next=i}get opaque(){return 0==this.mode}get inherit(){return 1==this.mode}sort(e){return!e||e.depth<this.depth?(this.next=e,this):(e.next=this.sort(e.next),e)}get depth(){return this.context?this.context.length:0}}function u(e,t){let n=Object.create(null);for(let t of e)if(Array.isArray(t.tag))for(let e of t.tag)n[e.id]=t.class;else n[t.tag.id]=t.class;let{scope:i,all:r=null}=t||{};return{style:e=>{let t=r;for(let i of e)for(let e of i.set){let i=n[e.id];if(i){t=t?t+" "+i:i;break}}return t},scope:i}}function d(e,t,n,i=0,r=e.length){let o=new f(i,Array.isArray(t)?t:[t],n);o.highlightRange(e.cursor(),i,r,"",o.highlighters),o.flush(r)}h.empty=new h([],2,null);class f{constructor(e,t,n){this.at=e,this.highlighters=t,this.span=n,this.class=""}startSpan(e,t){t!=this.class&&(this.flush(e),e>this.at&&(this.at=e),this.class=t)}flush(e){e>this.at&&this.class&&this.span(this.at,e,this.class)}highlightRange(e,t,n,r,o){let{type:s,from:a,to:l}=e;if(a>=n||l<=t)return;s.isTop&&(o=this.highlighters.filter(e=>!e.scope||e.scope(s)));let u=r,d=function(e){let t=e.type.prop(c);for(;t&&t.context&&!e.matchContext(t.context);)t=t.next;return t||null}(e)||h.empty,f=function(e,t){let n=null;for(let i of e){let e=i.style(t);e&&(n=n?n+" "+e:e)}return n}(o,d.tags);if(f&&(u&&(u+=" "),u+=f,1==d.mode&&(r+=(r?" ":"")+f)),this.startSpan(Math.max(t,a),u),d.opaque)return;let p=e.tree&&e.tree.prop(i.md.mounted);if(p&&p.overlay){let i=e.node.enter(p.overlay[0].from+a,1),s=this.highlighters.filter(e=>!e.scope||e.scope(p.tree.type)),c=e.firstChild();for(let h=0,d=a;;h++){let f=h<p.overlay.length?p.overlay[h]:null,m=f?f.from+a:l,g=Math.max(t,d),v=Math.min(n,m);if(g<v&&c)for(;e.from<v&&(this.highlightRange(e,g,v,r,o),this.startSpan(Math.min(v,e.to),u),!(e.to>=m)&&e.nextSibling()););if(!f||m>n)break;(d=f.to+a)>t&&(this.highlightRange(i.cursor(),Math.max(t,f.from+a),Math.min(n,d),"",s),this.startSpan(Math.min(n,d),u))}c&&e.parent()}else if(e.firstChild()){p&&(r="");do{if(e.to<=t)continue;if(e.from>=n)break;this.highlightRange(e,t,n,r,o),this.startSpan(Math.min(n,e.to),u)}while(e.nextSibling());e.parent()}}}let p=o.define,m=p(),g=p(),v=p(g),b=p(g),y=p(),x=p(y),w=p(y),k=p(),_=p(k),z=p(),M=p(),S=p(),C=p(S),T=p(),E={comment:m,lineComment:p(m),blockComment:p(m),docComment:p(m),name:g,variableName:p(g),typeName:v,tagName:p(v),propertyName:b,attributeName:p(b),className:p(g),labelName:p(g),namespace:p(g),macroName:p(g),literal:y,string:x,docString:p(x),character:p(x),attributeValue:p(x),number:w,integer:p(w),float:p(w),bool:p(y),regexp:p(y),escape:p(y),color:p(y),url:p(y),keyword:z,self:p(z),null:p(z),atom:p(z),unit:p(z),modifier:p(z),operatorKeyword:p(z),controlKeyword:p(z),definitionKeyword:p(z),moduleKeyword:p(z),operator:M,derefOperator:p(M),arithmeticOperator:p(M),logicOperator:p(M),bitwiseOperator:p(M),compareOperator:p(M),updateOperator:p(M),definitionOperator:p(M),typeOperator:p(M),controlOperator:p(M),punctuation:S,separator:p(S),bracket:C,angleBracket:p(C),squareBracket:p(C),paren:p(C),brace:p(C),content:k,heading:_,heading1:p(_),heading2:p(_),heading3:p(_),heading4:p(_),heading5:p(_),heading6:p(_),contentSeparator:p(k),list:p(k),quote:p(k),emphasis:p(k),strong:p(k),link:p(k),monospace:p(k),strikethrough:p(k),inserted:p(),deleted:p(),changed:p(),invalid:p(),meta:T,documentMeta:p(T),annotation:p(T),processingInstruction:p(T),definition:o.defineModifier("definition"),constant:o.defineModifier("constant"),function:o.defineModifier("function"),standard:o.defineModifier("standard"),local:o.defineModifier("local"),special:o.defineModifier("special")};for(let e in E){let t=E[e];t instanceof o&&(t.name=e)}u([{tag:E.link,class:"tok-link"},{tag:E.heading,class:"tok-heading"},{tag:E.emphasis,class:"tok-emphasis"},{tag:E.strong,class:"tok-strong"},{tag:E.keyword,class:"tok-keyword"},{tag:E.atom,class:"tok-atom"},{tag:E.bool,class:"tok-bool"},{tag:E.url,class:"tok-url"},{tag:E.labelName,class:"tok-labelName"},{tag:E.inserted,class:"tok-inserted"},{tag:E.deleted,class:"tok-deleted"},{tag:E.literal,class:"tok-literal"},{tag:E.string,class:"tok-string"},{tag:E.number,class:"tok-number"},{tag:[E.regexp,E.escape,E.special(E.string)],class:"tok-string2"},{tag:E.variableName,class:"tok-variableName"},{tag:E.local(E.variableName),class:"tok-variableName tok-local"},{tag:E.definition(E.variableName),class:"tok-variableName tok-definition"},{tag:E.special(E.variableName),class:"tok-variableName2"},{tag:E.definition(E.propertyName),class:"tok-propertyName tok-definition"},{tag:E.typeName,class:"tok-typeName"},{tag:E.namespace,class:"tok-namespace"},{tag:E.className,class:"tok-className"},{tag:E.macroName,class:"tok-macroName"},{tag:E.propertyName,class:"tok-propertyName"},{tag:E.operator,class:"tok-operator"},{tag:E.comment,class:"tok-comment"},{tag:E.meta,class:"tok-meta"},{tag:E.invalid,class:"tok-invalid"},{tag:E.punctuation,class:"tok-punctuation"}])},96236:function(e,t,n){"use strict";n.d(t,{Fw:function(){return _},fC:function(){return S},wy:function(){return w}});var i=n(75271),r=n(99622),o=n(18052),s=n(142),a=n(49016),l=n(26729),c=n(26861),h=n(3256),u=n(622),d=n(52676),f=Object.defineProperty,p=(e,t)=>f(e,"name",{value:t,configurable:!0}),m="Collapsible",[g,v]=(0,o.b)(m),[b,y]=g(m),x=i.forwardRef(p(function(e,t){let{__scopeCollapsible:n,open:r,defaultOpen:o,disabled:a,onOpenChange:l,...h}=e,[f,p]=(0,s.T)({prop:r,defaultProp:o??!1,onChange:l,caller:m});return(0,d.jsx)(b,{scope:n,disabled:a,contentId:(0,u.M)(),open:f,onOpenToggle:i.useCallback(()=>p(e=>!e),[p]),children:(0,d.jsx)(c.WV.div,{"data-state":M(f),"data-disabled":a?"":void 0,...h,ref:t})})},"Collapsible")),w=i.forwardRef(p(function(e,t){let{__scopeCollapsible:n,...i}=e,o=y("CollapsibleTrigger",n);return(0,d.jsx)(c.WV.button,{type:"button","aria-controls":o.open?o.contentId:void 0,"aria-expanded":o.open||!1,"data-state":M(o.open),"data-disabled":o.disabled?"":void 0,disabled:o.disabled,...i,ref:t,onClick:(0,r.Mj)(e.onClick,o.onOpenToggle)})},"CollapsibleTrigger")),k="CollapsibleContent",_=i.forwardRef(p(function(e,t){let{forceMount:n,...i}=e,r=y(k,e.__scopeCollapsible);return(0,d.jsx)(h.z,{present:n||r.open,children:({present:e})=>(0,d.jsx)(z,{...i,ref:t,present:e})})},"CollapsibleContent")),z=i.forwardRef(p(function(e,t){let{__scopeCollapsible:n,present:r,children:o,...s}=e,h=y(k,n),[u,f]=i.useState(r),p=i.useRef(null),m=(0,l.e)(t,p),g=i.useRef(0),v=g.current,b=i.useRef(0),x=b.current,w=h.open||u,_=i.useRef(w),z=i.useRef(void 0);return i.useEffect(()=>{let e=requestAnimationFrame(()=>_.current=!1);return()=>cancelAnimationFrame(e)},[]),(0,a.b)(()=>{let e=p.current;if(e){z.current=z.current||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration="0s",e.style.animationName="none";let t=e.getBoundingClientRect();g.current=t.height,b.current=t.width,_.current||(e.style.transitionDuration=z.current.transitionDuration,e.style.animationName=z.current.animationName),f(r)}},[h.open,r]),(0,d.jsx)(c.WV.div,{"data-state":M(h.open),"data-disabled":h.disabled?"":void 0,id:h.contentId,hidden:!w,...s,ref:m,style:{"--radix-collapsible-content-height":v?`${v}px`:void 0,"--radix-collapsible-content-width":x?`${x}px`:void 0,...e.style},children:w&&o})},"CollapsibleContentImpl"));function M(e){return e?"open":"closed"}p(M,"getState");var S=x},72782:function(e,t,n){"use strict";n.d(t,{VY:function(){return U},fC:function(){return B},h_:function(){return F},xz:function(){return V}});var i=n(75271),r=n(99622),o=n(26729),s=n(18052),a=n(80200),l=n(15498),c=n(95602),h=n(622),u=n(69818),d=n(4643),f=n(3256),p=n(26861),m=n(75114),g=n(142),v=n(66268),b=n(40088),y=n(52676),x=Object.defineProperty,w=(e,t)=>x(e,"name",{value:t,configurable:!0}),k="Popover",[_,z]=(0,s.b)(k,[u.D7]),M=(0,u.D7)(),[S,C]=_(k),T=w(e=>{let{__scopePopover:t,children:n,open:r,defaultOpen:o,onOpenChange:s,modal:a=!1}=e,l=M(t),c=i.useRef(null),[d,f]=i.useState(!1),[p,m]=(0,g.T)({prop:r,defaultProp:o??!1,onChange:s,caller:k});return(0,y.jsx)(u.fC,{...l,children:(0,y.jsx)(S,{scope:t,contentId:(0,h.M)(),triggerRef:c,open:p,onOpenChange:m,onOpenToggle:i.useCallback(()=>m(e=>!e),[m]),hasCustomAnchor:d,onCustomAnchorAdd:i.useCallback(()=>f(!0),[]),onCustomAnchorRemove:i.useCallback(()=>f(!1),[]),modal:a,children:n})})},"Popover"),E=i.forwardRef(w(function(e,t){let{__scopePopover:n,...i}=e,s=C("PopoverTrigger",n),a=M(n),l=(0,o.e)(t,s.triggerRef),c=(0,y.jsx)(p.WV.button,{type:"button","aria-haspopup":"dialog","aria-expanded":s.open,"aria-controls":s.open?s.contentId:void 0,"data-state":R(s.open),...i,ref:l,onClick:(0,r.Mj)(e.onClick,s.onOpenToggle)});return s.hasCustomAnchor?c:(0,y.jsx)(u.ee,{asChild:!0,...a,children:c})},"PopoverTrigger")),A="PopoverPortal",[O,j]=_(A,{forceMount:void 0}),P=w(e=>{let{__scopePopover:t,forceMount:n,children:i,container:r}=e,o=C(A,t);return(0,y.jsx)(O,{scope:t,forceMount:n,children:(0,y.jsx)(f.z,{present:n||o.open,children:(0,y.jsx)(d.h,{asChild:!0,container:r,children:i})})})},"PopoverPortal"),I="PopoverContent",$=i.forwardRef(w(function(e,t){let n=j(I,e.__scopePopover),{forceMount:i=n.forceMount,...r}=e,o=C(I,e.__scopePopover);return(0,y.jsx)(f.z,{present:i||o.open,children:o.modal?(0,y.jsx)(L,{...r,ref:t}):(0,y.jsx)(D,{...r,ref:t})})},"PopoverContent")),N=(0,m.Z8)("PopoverContent.RemoveScroll"),L=i.forwardRef(w(function(e,t){let n=C(I,e.__scopePopover),s=i.useRef(null),a=(0,o.e)(t,s),l=i.useRef(!1);return i.useEffect(()=>{let e=s.current;if(e)return(0,v.Ry)(e)},[]),(0,y.jsx)(b.Z,{as:N,allowPinchZoom:!0,children:(0,y.jsx)(H,{...e,ref:a,trapFocus:n.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:(0,r.Mj)(e.onCloseAutoFocus,e=>{e.preventDefault(),l.current||n.triggerRef.current?.focus()}),onPointerDownOutside:(0,r.Mj)(e.onPointerDownOutside,e=>{let t=e.detail.originalEvent,n=0===t.button&&!0===t.ctrlKey,i=2===t.button||n;l.current=i},{checkForDefaultPrevented:!1}),onFocusOutside:(0,r.Mj)(e.onFocusOutside,e=>e.preventDefault(),{checkForDefaultPrevented:!1})})})},"PopoverContentModal")),D=i.forwardRef(w(function(e,t){let n=C(I,e.__scopePopover),r=i.useRef(!1),o=i.useRef(!1);return(0,y.jsx)(H,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),t.defaultPrevented||(r.current||n.triggerRef.current?.focus(),t.preventDefault()),r.current=!1,o.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),t.defaultPrevented||(r.current=!0,"pointerdown"!==t.detail.originalEvent.type||(o.current=!0));let i=t.target;n.triggerRef.current?.contains(i)&&t.preventDefault(),"focusin"===t.detail.originalEvent.type&&o.current&&t.preventDefault()}})},"PopoverContentNonModal")),H=i.forwardRef(w(function(e,t){let{__scopePopover:n,trapFocus:i,onOpenAutoFocus:r,onCloseAutoFocus:o,disableOutsidePointerEvents:s,onEscapeKeyDown:h,onPointerDownOutside:d,onFocusOutside:f,onInteractOutside:p,...m}=e,g=C(I,n),v=M(n);return(0,l.EW)(),(0,y.jsx)(c.M,{asChild:!0,loop:!0,trapped:i,onMountAutoFocus:r,onUnmountAutoFocus:o,children:(0,y.jsx)(a.XB,{asChild:!0,disableOutsidePointerEvents:s,onInteractOutside:p,onEscapeKeyDown:h,onPointerDownOutside:d,onFocusOutside:f,onDismiss:()=>g.onOpenChange(!1),deferPointerDownOutside:!0,children:(0,y.jsx)(u.VY,{"data-state":R(g.open),role:"dialog",id:g.contentId,...v,...m,ref:t,style:{...m.style,"--radix-popover-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-popover-content-available-width":"var(--radix-popper-available-width)","--radix-popover-content-available-height":"var(--radix-popper-available-height)","--radix-popover-trigger-width":"var(--radix-popper-anchor-width)","--radix-popover-trigger-height":"var(--radix-popper-anchor-height)"}})})})},"PopoverContentImpl"));function R(e){return e?"open":"closed"}w(R,"getState");var B=T,V=E,F=P,U=$},14884:function(e,t,n){"use strict";n.d(t,{Ns:function(){return ee},fC:function(){return G},gb:function(){return S},l_:function(){return K},q4:function(){return L}});var i=n(75271),r=n(26861),o=n(3256),s=n(18052),a=n(26729),l=n(38605),c=n(25904),h=n(49016),u=n(88015),d=n(99622),f=n(52676),p=Object.defineProperty,m=(e,t)=>p(e,"name",{value:t,configurable:!0});function g(e,t){return i.useReducer((e,n)=>t[e][n]??e,e)}m(g,"useStateMachine");var v="ScrollArea",[b,y]=(0,s.b)(v),[x,w]=b(v),k=i.forwardRef(m(function(e,t){let{__scopeScrollArea:n,type:o="hover",dir:s,scrollHideDelay:l=600,...h}=e,[u,d]=i.useState(null),[p,m]=i.useState(null),[g,v]=i.useState(null),[b,y]=i.useState(null),[w,k]=i.useState(null),[_,z]=i.useState(0),[M,S]=i.useState(0),[C,T]=i.useState(!1),[E,A]=i.useState(!1),O=(0,a.e)(t,d),j=(0,c.gm)(s);return(0,f.jsx)(x,{scope:n,type:o,dir:j,scrollHideDelay:l,scrollArea:u,viewport:p,onViewportChange:m,content:g,onContentChange:v,scrollbarX:b,onScrollbarXChange:y,scrollbarXEnabled:C,onScrollbarXEnabledChange:T,scrollbarY:w,onScrollbarYChange:k,scrollbarYEnabled:E,onScrollbarYEnabledChange:A,onCornerWidthChange:z,onCornerHeightChange:S,children:(0,f.jsx)(r.WV.div,{dir:j,...h,ref:O,style:{position:"relative","--radix-scroll-area-corner-width":_+"px","--radix-scroll-area-corner-height":M+"px",...e.style}})})},"ScrollArea")),_=i.forwardRef(m(function(e,t){let{__scopeScrollArea:n,children:o,nonce:s,...l}=e,c=w("ScrollAreaViewport",n),h=i.useRef(null),u=(0,a.e)(t,h,c.onViewportChange);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(z,{nonce:s}),(0,f.jsx)(r.WV.div,{"data-radix-scroll-area-viewport":"",...l,ref:u,style:{overflowX:c.scrollbarXEnabled?"scroll":"hidden",overflowY:c.scrollbarYEnabled?"scroll":"hidden",...e.style},children:(0,f.jsx)("div",{ref:c.onContentChange,style:{minWidth:"100%",display:"table"},children:o})})]})},"ScrollAreaViewport")),z=i.memo(m(function({nonce:e}){return(0,f.jsx)("style",{dangerouslySetInnerHTML:{__html:"[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}"},nonce:e})},"ScrollAreaViewportStyle"),(e,t)=>e.nonce===t.nonce),M="ScrollAreaScrollbar",S=i.forwardRef(m(function(e,t){let{forceMount:n,...r}=e,o=w(M,e.__scopeScrollArea),{onScrollbarXEnabledChange:s,onScrollbarYEnabledChange:a}=o,l="horizontal"===e.orientation;return i.useEffect(()=>(l?s(!0):a(!0),()=>{l?s(!1):a(!1)}),[l,s,a]),"hover"===o.type?(0,f.jsx)(C,{...r,ref:t,forceMount:n}):"scroll"===o.type?(0,f.jsx)(T,{...r,ref:t,forceMount:n}):"auto"===o.type?(0,f.jsx)(E,{...r,ref:t,forceMount:n}):"always"===o.type?(0,f.jsx)(A,{...r,ref:t,"data-state":"visible"}):null},"ScrollAreaScrollbar")),C=i.forwardRef(m(function(e,t){let{forceMount:n,...r}=e,s=w(M,e.__scopeScrollArea),[a,l]=i.useState(!1);return i.useEffect(()=>{let e=s.scrollArea,t=0;if(e){let n=m(()=>{window.clearTimeout(t),l(!0)},"handlePointerEnter"),i=m(()=>{t=window.setTimeout(()=>l(!1),s.scrollHideDelay)},"handlePointerLeave");return e.addEventListener("pointerenter",n),e.addEventListener("pointerleave",i),()=>{window.clearTimeout(t),e.removeEventListener("pointerenter",n),e.removeEventListener("pointerleave",i)}}},[s.scrollArea,s.scrollHideDelay]),(0,f.jsx)(o.z,{present:n||a,children:(0,f.jsx)(E,{"data-state":a?"visible":"hidden",...r,ref:t})})},"ScrollAreaScrollbarHover")),T=i.forwardRef(m(function(e,t){let{forceMount:n,...r}=e,s=w(M,e.__scopeScrollArea),a="horizontal"===e.orientation,l=Q(()=>h("SCROLL_END"),100),[c,h]=g("hidden",{hidden:{SCROLL:"scrolling"},scrolling:{SCROLL_END:"idle",POINTER_ENTER:"interacting"},interacting:{SCROLL:"interacting",POINTER_LEAVE:"idle"},idle:{HIDE:"hidden",SCROLL:"scrolling",POINTER_ENTER:"interacting"}});return i.useEffect(()=>{if("idle"===c){let e=window.setTimeout(()=>h("HIDE"),s.scrollHideDelay);return()=>window.clearTimeout(e)}},[c,s.scrollHideDelay,h]),i.useEffect(()=>{let e=s.viewport,t=a?"scrollLeft":"scrollTop";if(e){let n=e[t],i=m(()=>{let i=e[t];n!==i&&(h("SCROLL"),l()),n=i},"handleScroll");return e.addEventListener("scroll",i),()=>e.removeEventListener("scroll",i)}},[s.viewport,a,h,l]),(0,f.jsx)(o.z,{present:n||"hidden"!==c,children:(0,f.jsx)(A,{"data-state":"hidden"===c?"hidden":"visible",...r,ref:t,onPointerEnter:(0,d.Mj)(e.onPointerEnter,()=>h("POINTER_ENTER")),onPointerLeave:(0,d.Mj)(e.onPointerLeave,()=>h("POINTER_LEAVE"))})})},"ScrollAreaScrollbarScroll")),E=i.forwardRef(m(function(e,t){let n=w(M,e.__scopeScrollArea),{forceMount:r,...s}=e,[a,l]=i.useState(!1),c="horizontal"===e.orientation,h=Q(()=>{if(n.viewport){let e=n.viewport.offsetWidth<n.viewport.scrollWidth,t=n.viewport.offsetHeight<n.viewport.scrollHeight;l(c?e:t)}},10);return X(n.viewport,h),X(n.content,h),(0,f.jsx)(o.z,{present:r||a,children:(0,f.jsx)(A,{"data-state":a?"visible":"hidden",...s,ref:t})})},"ScrollAreaScrollbarAuto")),A=i.forwardRef(m(function(e,t){let{orientation:n="vertical",...r}=e,o=w(M,e.__scopeScrollArea),s=i.useRef(null),a=i.useRef(0),[l,c]=i.useState({content:0,viewport:0,scrollbar:{size:0,paddingStart:0,paddingEnd:0}}),h=F(l.viewport,l.content),u={...r,sizes:l,onSizesChange:c,hasThumb:!!(h>0&&h<1),onThumbChange:m(e=>s.current=e,"onThumbChange"),onThumbPointerUp:m(()=>a.current=0,"onThumbPointerUp"),onThumbPointerDown:m(e=>a.current=e,"onThumbPointerDown")};function d(e,t){return W(e,a.current,l,t)}return(m(d,"getScrollPosition"),"horizontal"===n)?(0,f.jsx)(O,{...u,ref:t,onThumbPositionChange:()=>{if(o.viewport&&s.current){let e=q(o.viewport.scrollLeft,l,o.dir);s.current.style.transform=`translate3d(${e}px, 0, 0)`}},onWheelScroll:e=>{o.viewport&&(o.viewport.scrollLeft=e)},onDragScroll:e=>{o.viewport&&(o.viewport.scrollLeft=d(e,o.dir))}}):"vertical"===n?(0,f.jsx)(j,{...u,ref:t,onThumbPositionChange:()=>{if(o.viewport&&s.current){let e=q(o.viewport.scrollTop,l);s.current.style.transform=`translate3d(0, ${e}px, 0)`}},onWheelScroll:e=>{o.viewport&&(o.viewport.scrollTop=e)},onDragScroll:e=>{o.viewport&&(o.viewport.scrollTop=d(e))}}):null},"ScrollAreaScrollbarVisible")),O=i.forwardRef(m(function(e,t){let{sizes:n,onSizesChange:r,...o}=e,s=w(M,e.__scopeScrollArea),[l,c]=i.useState(),h=i.useRef(null),u=(0,a.e)(t,h,s.onScrollbarXChange);return i.useEffect(()=>{h.current&&c(getComputedStyle(h.current))},[h]),(0,f.jsx)($,{"data-orientation":"horizontal",...o,ref:u,sizes:n,style:{bottom:0,left:"rtl"===s.dir?"var(--radix-scroll-area-corner-width)":0,right:"ltr"===s.dir?"var(--radix-scroll-area-corner-width)":0,"--radix-scroll-area-thumb-width":U(n)+"px",...e.style},onThumbPointerDown:t=>e.onThumbPointerDown(t.x),onDragScroll:t=>e.onDragScroll(t.x),onWheelScroll:(t,n)=>{if(s.viewport){let i=s.viewport.scrollLeft+t.deltaX;e.onWheelScroll(i),Z(i,n)&&t.preventDefault()}},onResize:()=>{h.current&&s.viewport&&l&&r({content:s.viewport.scrollWidth,viewport:s.viewport.offsetWidth,scrollbar:{size:h.current.clientWidth,paddingStart:V(l.paddingLeft),paddingEnd:V(l.paddingRight)}})}})},"ScrollAreaScrollbarX")),j=i.forwardRef(m(function(e,t){let{sizes:n,onSizesChange:r,...o}=e,s=w(M,e.__scopeScrollArea),[l,c]=i.useState(),h=i.useRef(null),u=(0,a.e)(t,h,s.onScrollbarYChange);return i.useEffect(()=>{h.current&&c(getComputedStyle(h.current))},[h]),(0,f.jsx)($,{"data-orientation":"vertical",...o,ref:u,sizes:n,style:{top:0,right:"ltr"===s.dir?0:void 0,left:"rtl"===s.dir?0:void 0,bottom:"var(--radix-scroll-area-corner-height)","--radix-scroll-area-thumb-height":U(n)+"px",...e.style},onThumbPointerDown:t=>e.onThumbPointerDown(t.y),onDragScroll:t=>e.onDragScroll(t.y),onWheelScroll:(t,n)=>{if(s.viewport){let i=s.viewport.scrollTop+t.deltaY;e.onWheelScroll(i),Z(i,n)&&t.preventDefault()}},onResize:()=>{h.current&&s.viewport&&l&&r({content:s.viewport.scrollHeight,viewport:s.viewport.offsetHeight,scrollbar:{size:h.current.clientHeight,paddingStart:V(l.paddingTop),paddingEnd:V(l.paddingBottom)}})}})},"ScrollAreaScrollbarY")),[P,I]=b(M),$=i.forwardRef(m(function(e,t){let{__scopeScrollArea:n,sizes:o,hasThumb:s,onThumbChange:c,onThumbPointerUp:h,onThumbPointerDown:u,onThumbPositionChange:p,onDragScroll:g,onWheelScroll:v,onResize:b,...y}=e,x=w(M,n),[k,_]=i.useState(null),z=(0,a.e)(t,_),S=i.useRef(null),C=i.useRef(""),T=x.viewport,E=o.content-o.viewport,A=(0,l.W)(v),O=(0,l.W)(p),j=Q(b,10);function I(e){S.current&&g({x:e.clientX-S.current.left,y:e.clientY-S.current.top})}return m(I,"handleDragScroll"),i.useEffect(()=>{let e=m(e=>{let t=e.target;k?.contains(t)&&A(e,E)},"handleWheel");return document.addEventListener("wheel",e,{passive:!1}),()=>document.removeEventListener("wheel",e,{passive:!1})},[T,k,E,A]),i.useEffect(O,[o,O]),X(k,j),X(x.content,j),(0,f.jsx)(P,{scope:n,scrollbar:k,hasThumb:s,onThumbChange:(0,l.W)(c),onThumbPointerUp:(0,l.W)(h),onThumbPositionChange:O,onThumbPointerDown:(0,l.W)(u),children:(0,f.jsx)(r.WV.div,{...y,ref:z,style:{position:"absolute",...y.style},onPointerDown:(0,d.Mj)(e.onPointerDown,e=>{0===e.button&&(e.target.setPointerCapture(e.pointerId),S.current=k.getBoundingClientRect(),C.current=document.body.style.webkitUserSelect,document.body.style.webkitUserSelect="none",x.viewport&&(x.viewport.style.scrollBehavior="auto"),I(e))}),onPointerMove:(0,d.Mj)(e.onPointerMove,I),onPointerUp:(0,d.Mj)(e.onPointerUp,e=>{let t=e.target;t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),document.body.style.webkitUserSelect=C.current,x.viewport&&(x.viewport.style.scrollBehavior=""),S.current=null})})})},"ScrollAreaScrollbarImpl")),N="ScrollAreaThumb",L=i.forwardRef(m(function(e,t){let{forceMount:n,...i}=e,r=I(N,e.__scopeScrollArea);return(0,f.jsx)(o.z,{present:n||r.hasThumb,children:(0,f.jsx)(D,{ref:t,...i})})},"ScrollAreaThumb")),D=i.forwardRef(m(function(e,t){let{__scopeScrollArea:n,style:o,...s}=e,l=w(N,n),c=I(N,n),{onThumbPositionChange:h}=c,u=(0,a.e)(t,c.onThumbChange),p=i.useRef(void 0),g=Q(()=>{p.current&&(p.current(),p.current=void 0)},100);return i.useEffect(()=>{let e=l.viewport;if(e){let t=m(()=>{if(g(),!p.current){let t=Y(e,h);p.current=t,h()}},"handleScroll");return h(),e.addEventListener("scroll",t),()=>e.removeEventListener("scroll",t)}},[l.viewport,g,h]),(0,f.jsx)(r.WV.div,{"data-state":c.hasThumb?"visible":"hidden",...s,ref:u,style:{width:"var(--radix-scroll-area-thumb-width)",height:"var(--radix-scroll-area-thumb-height)",...o},onPointerDownCapture:(0,d.Mj)(e.onPointerDownCapture,e=>{let t=e.target.getBoundingClientRect(),n=e.clientX-t.left,i=e.clientY-t.top;c.onThumbPointerDown({x:n,y:i})}),onPointerUp:(0,d.Mj)(e.onPointerUp,c.onThumbPointerUp)})},"ScrollAreaThumbImpl")),H="ScrollAreaCorner",R=i.forwardRef(m(function(e,t){let n=w(H,e.__scopeScrollArea),i=!!(n.scrollbarX&&n.scrollbarY);return"scroll"!==n.type&&i?(0,f.jsx)(B,{...e,ref:t}):null},"ScrollAreaCorner")),B=i.forwardRef(m(function(e,t){let{__scopeScrollArea:n,...o}=e,s=w(H,n),[a,l]=i.useState(0),[c,h]=i.useState(0),u=!!(a&&c),{onCornerWidthChange:d,onCornerHeightChange:p}=s;return X(s.scrollbarX,()=>{let e=s.scrollbarX?.offsetHeight||0;s.onCornerHeightChange(e),h(e)}),X(s.scrollbarY,()=>{let e=s.scrollbarY?.offsetWidth||0;s.onCornerWidthChange(e),l(e)}),i.useEffect(()=>()=>{d(0),p(0)},[d,p]),u?(0,f.jsx)(r.WV.div,{...o,ref:t,style:{width:a,height:c,position:"absolute",right:"ltr"===s.dir?0:void 0,left:"rtl"===s.dir?0:void 0,bottom:0,...e.style}}):null},"ScrollAreaCornerImpl"));function V(e){return e?parseInt(e,10):0}function F(e,t){let n=e/t;return isNaN(n)?0:n}function U(e){let t=F(e.viewport,e.content),n=e.scrollbar.paddingStart+e.scrollbar.paddingEnd;return Math.max((e.scrollbar.size-n)*t,18)}function W(e,t,n,i="ltr"){let r=U(n),o=t||r/2,s=n.scrollbar.paddingStart+o,a=n.scrollbar.size-n.scrollbar.paddingEnd-(r-o),l=n.content-n.viewport;return J([s,a],"ltr"===i?[0,l]:[-1*l,0])(e)}function q(e,t,n="ltr"){let i=U(t),r=t.scrollbar.paddingStart+t.scrollbar.paddingEnd,o=t.scrollbar.size-r,s=t.content-t.viewport,a=(0,u.u)(e,"ltr"===n?[0,s]:[-1*s,0]);return J([0,s],[0,o-i])(a)}function J(e,t){return n=>{if(e[0]===e[1]||t[0]===t[1])return t[0];let i=(t[1]-t[0])/(e[1]-e[0]);return t[0]+i*(n-e[0])}}function Z(e,t){return e>0&&e<t}m(V,"toInt"),m(F,"getThumbRatio"),m(U,"getThumbSize"),m(W,"getScrollPositionFromPointer"),m(q,"getThumbOffsetFromScroll"),m(J,"linearScale"),m(Z,"isScrollingWithinScrollbarBounds");var Y=m((e,t=()=>{})=>(e.scrollLeft,e.scrollTop,()=>window.cancelAnimationFrame(0)),"addUnlinkedScrollListener");function Q(e,t){let n=(0,l.W)(e),r=i.useRef(0);return i.useEffect(()=>()=>window.clearTimeout(r.current),[]),i.useCallback(()=>{window.clearTimeout(r.current),r.current=window.setTimeout(n,t)},[n,t])}function X(e,t){let n=(0,l.W)(t);(0,h.b)(()=>{let t=0;if(e){let i=new ResizeObserver(()=>{cancelAnimationFrame(t),t=window.requestAnimationFrame(n)});return i.observe(e),()=>{window.cancelAnimationFrame(t),i.unobserve(e)}}},[e,n])}m(Q,"useDebounceCallback"),m(X,"useResizeObserver");var G=k,K=_,ee=R},42266:function(e,t,n){"use strict";n.d(t,{VY:function(){return A},aV:function(){return T},fC:function(){return C},xz:function(){return E}});var i=n(75271),r=n(99622),o=n(18052),s=n(27601),a=n(3256),l=n(26861),c=n(25904),h=n(142),u=n(622),d=n(52676),f=Object.defineProperty,p=(e,t)=>f(e,"name",{value:t,configurable:!0}),m="Tabs",[g,v]=(0,o.b)(m,[s.Pc]),b=(0,s.Pc)(),[y,x]=g(m),w=i.forwardRef(p(function(e,t){let{__scopeTabs:n,value:i,onValueChange:r,defaultValue:o,orientation:s="horizontal",dir:a,activationMode:f="automatic",...p}=e,g=(0,c.gm)(a),[v,b]=(0,h.T)({prop:i,onChange:r,defaultProp:o??"",caller:m});return(0,d.jsx)(y,{scope:n,baseId:(0,u.M)(),value:v,onValueChange:b,orientation:s,dir:g,activationMode:f,children:(0,d.jsx)(l.WV.div,{dir:g,"data-orientation":s,...p,ref:t})})},"Tabs")),k=i.forwardRef(p(function(e,t){let{__scopeTabs:n,loop:i=!0,...r}=e,o=x("TabsList",n),a=b(n);return(0,d.jsx)(s.fC,{asChild:!0,...a,orientation:o.orientation,dir:o.dir,loop:i,children:(0,d.jsx)(l.WV.div,{role:"tablist","aria-orientation":o.orientation,...r,ref:t})})},"TabsList")),_=i.forwardRef(p(function(e,t){let{__scopeTabs:n,value:i,disabled:o=!1,...a}=e,c=x("TabsTrigger",n),h=b(n),u=M(c.baseId,i),f=S(c.baseId,i),p=i===c.value;return(0,d.jsx)(s.ck,{asChild:!0,...h,focusable:!o,active:p,children:(0,d.jsx)(l.WV.button,{type:"button",role:"tab","aria-selected":p,"aria-controls":f,"data-state":p?"active":"inactive","data-disabled":o?"":void 0,disabled:o,id:u,...a,ref:t,onMouseDown:(0,r.Mj)(e.onMouseDown,e=>{o||0!==e.button||!1!==e.ctrlKey?e.preventDefault():c.onValueChange(i)}),onKeyDown:(0,r.Mj)(e.onKeyDown,e=>{!o&&e.target===e.currentTarget&&[" ","Enter"].includes(e.key)&&c.onValueChange(i)}),onFocus:(0,r.Mj)(e.onFocus,()=>{let e="manual"!==c.activationMode;p||o||!e||c.onValueChange(i)})})})},"TabsTrigger")),z=i.forwardRef(p(function(e,t){let{__scopeTabs:n,value:r,forceMount:o,children:s,...c}=e,h=x("TabsContent",n),u=M(h.baseId,r),f=S(h.baseId,r),p=r===h.value,m=i.useRef(p);return i.useEffect(()=>{let e=requestAnimationFrame(()=>m.current=!1);return()=>cancelAnimationFrame(e)},[]),(0,d.jsx)(a.z,{present:o||p,children:({present:n})=>(0,d.jsx)(l.WV.div,{"data-state":p?"active":"inactive","data-orientation":h.orientation,role:"tabpanel","aria-labelledby":u,hidden:!n,id:f,tabIndex:0,...c,ref:t,style:{...e.style,animationDuration:m.current?"0s":void 0},children:n&&s})})},"TabsContent"));function M(e,t){return`${e}-trigger-${t}`}function S(e,t){return`${e}-content-${t}`}p(M,"makeTriggerId"),p(S,"makeContentId");var C=w,T=k,E=_,A=z},77399:function(e,t,n){"use strict";n.d(t,{$B:function(){return r9},iM:function(){return oe},Bd:function(){return ot},Ux:function(){return on},qD:function(){return oi},_h:function(){return or},FH:function(){return oo},wY:function(){return os},Rb:function(){return oa},z4:function(){return ol},Zo:function(){return oc},OQ:function(){return oh},Tw:function(){return ou},G0:function(){return od},kK:function(){return of},dZ:function(){return op},_k:function(){return om},yM:function(){return og}});let i=globalThis,r=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),s=new WeakMap;class a{constructor(e,t,n){if(this._$cssResult$=!0,n!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(r&&void 0===e){let n=void 0!==t&&1===t.length;n&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&s.set(t,e))}return e}toString(){return this.cssText}}let l=e=>new a("string"==typeof e?e:e+"",void 0,o),c=(e,...t)=>new a(1===e.length?e[0]:t.reduce((t,n,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]),e,o),h=(e,t)=>{if(r)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement("style"),r=i.litNonce;void 0!==r&&t.setAttribute("nonce",r),t.textContent=n.cssText,e.appendChild(t)}},u=r?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return l(t)})(e):e,{is:d,defineProperty:f,getOwnPropertyDescriptor:p,getOwnPropertyNames:m,getOwnPropertySymbols:g,getPrototypeOf:v}=Object,b=globalThis,y=b.trustedTypes,x=y?y.emptyScript:"",w=b.reactiveElementPolyfillSupport,k=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?x:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=null!==e;break;case Number:n=null===e?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch(e){n=null}}return n}},z=(e,t)=>!d(e,t),M={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:z};Symbol.metadata??=Symbol("metadata"),b.litPropertyMetadata??=new WeakMap;class S extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=M){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,t);void 0!==i&&f(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){let{get:i,set:r}=p(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:i,set(t){let o=i?.call(this);r?.call(this,t),this.requestUpdate(e,o,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??M}static _$Ei(){if(this.hasOwnProperty(k("elementProperties")))return;let e=v(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(k("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(k("properties"))){let e=this.properties;for(let t of[...m(e),...g(e)])this.createProperty(t,e[t])}let e=this[Symbol.metadata];if(null!==e){let t=litPropertyMetadata.get(e);if(void 0!==t)for(let[e,n]of t)this.elementProperties.set(e,n)}for(let[e,t]of(this._$Eh=new Map,this.elementProperties)){let n=this._$Eu(e,t);void 0!==n&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e))for(let n of new Set(e.flat(1/0).reverse()))t.unshift(u(n));else void 0!==e&&t.push(u(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:"string"==typeof n?n:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map;for(let t of this.constructor.elementProperties.keys())this.hasOwnProperty(t)&&(e.set(t,this[t]),delete this[t]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return h(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(void 0!==i&&!0===n.reflect){let r=(void 0!==n.converter?.toAttribute?n.converter:_).toAttribute(t,n.type);this._$Em=e,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let n=this.constructor,i=n._$Eh.get(e);if(void 0!==i&&this._$Em!==i){let e=n.getPropertyOptions(i),r="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:_;this._$Em=i;let o=r.fromAttribute(t,e.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(e,t,n,i=!1,r){if(void 0!==e){let o=this.constructor;if(!1===i&&(r=this[e]),!(((n??=o.getPropertyOptions(e)).hasChanged??z)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:r},o){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),!0!==r||void 0!==o)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===i&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,i=this[t];!0!==e||this._$AL.has(t)||void 0===i||this.C(t,void 0,n,i)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}}S.elementStyles=[],S.shadowRootOptions={mode:"open"},S[k("elementProperties")]=new Map,S[k("finalized")]=new Map,w?.({ReactiveElement:S}),(b.reactiveElementVersions??=[]).push("2.1.2");let C=globalThis,T=e=>e,E=C.trustedTypes,A=E?E.createPolicy("lit-html",{createHTML:e=>e}):void 0,O="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+j,I=`<${P}>`,$=document,N=()=>$.createComment(""),L=e=>null===e||"object"!=typeof e&&"function"!=typeof e,D=Array.isArray,H=e=>D(e)||"function"==typeof e?.[Symbol.iterator],R="[ 	\n\f\r]",B=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V=/-->/g,F=/>/g,U=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,q=/"/g,J=/^(?:script|style|textarea|title)$/i,Z=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),Y=Z(1),Q=Z(2),X=(Z(3),Symbol.for("lit-noChange")),G=Symbol.for("lit-nothing"),K=new WeakMap,ee=$.createTreeWalker($,129);function et(e,t){if(!D(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}let en=(e,t)=>{let n=e.length-1,i=[],r,o=2===t?"<svg>":3===t?"<math>":"",s=B;for(let t=0;t<n;t++){let n=e[t],a,l,c=-1,h=0;for(;h<n.length&&(s.lastIndex=h,null!==(l=s.exec(n)));)h=s.lastIndex,s===B?"!--"===l[1]?s=V:void 0!==l[1]?s=F:void 0!==l[2]?(J.test(l[2])&&(r=RegExp("</"+l[2],"g")),s=U):void 0!==l[3]&&(s=U):s===U?">"===l[0]?(s=r??B,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,a=l[1],s=void 0===l[3]?U:'"'===l[3]?q:W):s===q||s===W?s=U:s===V||s===F?s=B:(s=U,r=void 0);let u=s===U&&e[t+1].startsWith("/>")?" ":"";o+=s===B?n+I:c>=0?(i.push(a),n.slice(0,c)+O+n.slice(c)+j+u):n+j+(-2===c?t:u)}return[et(e,o+(e[n]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]};class ei{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let r=0,o=0,s=e.length-1,a=this.parts,[l,c]=en(e,t);if(this.el=ei.createElement(l,n),ee.currentNode=this.el.content,2===t||3===t){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=ee.nextNode())&&a.length<s;){if(1===i.nodeType){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(O)){let t=c[o++],n=i.getAttribute(e).split(j),s=/([.?@])?(.*)/.exec(t);a.push({type:1,index:r,name:s[2],strings:n,ctor:"."===s[1]?el:"?"===s[1]?ec:"@"===s[1]?eh:ea}),i.removeAttribute(e)}else e.startsWith(j)&&(a.push({type:6,index:r}),i.removeAttribute(e));if(J.test(i.tagName)){let e=i.textContent.split(j),t=e.length-1;if(t>0){i.textContent=E?E.emptyScript:"";for(let n=0;n<t;n++)i.append(e[n],N()),ee.nextNode(),a.push({type:2,index:++r});i.append(e[t],N())}}}else if(8===i.nodeType){if(i.data===P)a.push({type:2,index:r});else{let e=-1;for(;-1!==(e=i.data.indexOf(j,e+1));)a.push({type:7,index:r}),e+=j.length-1}}r++}}static createElement(e,t){let n=$.createElement("template");return n.innerHTML=e,n}}function er(e,t,n=e,i){if(t===X)return t;let r=void 0!==i?n._$Co?.[i]:n._$Cl,o=L(t)?void 0:t._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(e))._$AT(e,n,i),void 0!==i?(n._$Co??=[])[i]=r:n._$Cl=r),void 0!==r&&(t=er(e,r._$AS(e,t.values),r,i)),t}class eo{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??$).importNode(t,!0);ee.currentNode=i;let r=ee.nextNode(),o=0,s=0,a=n[0];for(;void 0!==a;){if(o===a.index){let t;2===a.type?t=new es(r,r.nextSibling,this,e):1===a.type?t=new a.ctor(r,a.name,a.strings,this,e):6===a.type&&(t=new eu(r,this,e)),this._$AV.push(t),a=n[++s]}o!==a?.index&&(r=ee.nextNode(),o++)}return ee.currentNode=$,i}p(e){let t=0;for(let n of this._$AV)void 0!==n&&(void 0!==n.strings?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class es{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){L(e=er(this,e,t))?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==X&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):H(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&L(this._$AH)?this._$AA.nextSibling.data=e:this.T($.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,i="number"==typeof n?this._$AC(e):(void 0===n.el&&(n.el=ei.createElement(et(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{let e=new eo(i,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new ei(e)),t}k(e){D(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,i=0;for(let r of e)i===t.length?t.push(n=new es(this.O(N()),this.O(N()),this,this.options)):n=t[i],n._$AI(r),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=T(e).nextSibling;T(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ea{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,r){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,n.length>2||""!==n[0]||""!==n[1]?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=G}_$AI(e,t=this,n,i){let r=this.strings,o=!1;if(void 0===r)(o=!L(e=er(this,e,t,0))||e!==this._$AH&&e!==X)&&(this._$AH=e);else{let i,s;let a=e;for(e=r[0],i=0;i<r.length-1;i++)(s=er(this,a[n+i],t,i))===X&&(s=this._$AH[i]),o||=!L(s)||s!==this._$AH[i],s===G?e=G:e!==G&&(e+=(s??"")+r[i+1]),this._$AH[i]=s}o&&!i&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class el extends ea{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class ec extends ea{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class eh extends ea{constructor(e,t,n,i,r){super(e,t,n,i,r),this.type=5}_$AI(e,t=this){if((e=er(this,e,t,0)??G)===X)return;let n=this._$AH,i=e===G&&n!==G||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==G&&(n===G||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class eu{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){er(this,e)}}let ed=C.litHtmlPolyfillSupport;ed?.(ei,es),(C.litHtmlVersions??=[]).push("3.3.3");let ef=(e,t,n)=>{let i=n?.renderBefore??t,r=i._$litPart$;if(void 0===r){let e=n?.renderBefore??null;i._$litPart$=r=new es(t.insertBefore(N(),e),e,void 0,n??{})}return r._$AI(e),r},ep=globalThis;class em extends S{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ef(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}}em._$litElement$=!0,em.finalized=!0,ep.litElementHydrateSupport?.({LitElement:em});let eg=ep.litElementPolyfillSupport;eg?.({LitElement:em}),(ep.litElementVersions??=[]).push("4.2.2");let ev=e=>(t,n)=>{void 0!==n?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},eb={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:z},ey=(e=eb,t,n)=>{let{kind:i,metadata:r}=n,o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===i&&((e=Object.create(e)).wrapped=!0),o.set(n.name,e),"accessor"===i){let{name:i}=n;return{set(n){let r=t.get.call(this);t.set.call(this,n),this.requestUpdate(i,r,e,!0,n)},init(t){return void 0!==t&&this.C(i,void 0,e,t),t}}}if("setter"===i){let{name:i}=n;return function(n){let r=this[i];t.call(this,n),this.requestUpdate(i,r,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function ex(e){return(t,n)=>"object"==typeof n?ey(e,t,n):((e,t,n)=>{let i=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),i?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function ew(e){return ex({...e,state:!0,attribute:!1})}function ek(e){return(t,n)=>{Object.assign("function"==typeof t?t:t[n],e)}}var e_=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ez=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let eM=(()=>{let e,t,n=[ev("discord-action-row")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;e_(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host {
			display: flex;
			flex-wrap: wrap;
		}
	`;render(){return Y`<slot></slot>`}static{ez(t,i)}},t})();var eS=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},eC=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let eT=(()=>{let e,t,n=[ev("discord-attachments")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;eS(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host {
			display: grid;
			grid-auto-flow: row;
			grid-row-gap: 0.25rem;
			text-indent: 0;
			min-height: 0;
			min-width: 0;
			padding-top: 0.125rem;
			padding-bottom: 0.125rem;
			position: relative;
		}

		:host > * {
			justify-self: start;
			-ms-flex-item-align: start;
			align-self: start;
		}
	`;render(){return Y`<slot></slot>`}static{eC(t,i)}},t})();class eE extends Event{constructor(e,t,n,i){super("context-request",{bubbles:!0,composed:!0}),this.context=e,this.contextTarget=t,this.callback=n,this.subscribe=i??!1}}class eA{constructor(e,t,n,i){(this.subscribe=!1,this.provided=!1,this.value=void 0,this.t=(e,t)=>{this.unsubscribe&&(this.unsubscribe!==t&&(this.provided=!1,this.unsubscribe()),this.subscribe||this.unsubscribe()),this.value=e,this.host.requestUpdate(),this.provided&&!this.subscribe||(this.provided=!0,this.callback&&this.callback(e,t)),this.unsubscribe=t},this.host=e,void 0!==t.context)?(this.context=t.context,this.callback=t.callback,this.subscribe=t.subscribe??!1):(this.context=t,this.callback=n,this.subscribe=i??!1),this.host.addController(this)}hostConnected(){this.dispatchRequest()}hostDisconnected(){this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=void 0)}dispatchRequest(){this.host.dispatchEvent(new eE(this.context,this.host,this.t,this.subscribe))}}class eO{get value(){return this.o}set value(e){this.setValue(e)}setValue(e,t=!1){let n=t||!Object.is(e,this.o);this.o=e,n&&this.updateObservers()}constructor(e){this.subscriptions=new Map,this.updateObservers=()=>{for(let[e,{disposer:t}]of this.subscriptions)e(this.o,t)},void 0!==e&&(this.value=e)}addCallback(e,t,n){if(!n)return void e(this.value);this.subscriptions.has(e)||this.subscriptions.set(e,{disposer:()=>{this.subscriptions.delete(e)},consumerHost:t});let{disposer:i}=this.subscriptions.get(e);e(this.value,i)}clearCallbacks(){this.subscriptions.clear()}}class ej extends Event{constructor(e,t){super("context-provider",{bubbles:!0,composed:!0}),this.context=e,this.contextTarget=t}}class eP extends eO{constructor(e,t,n){super(void 0!==t.context?t.initialValue:n),this.onContextRequest=e=>{if(e.context!==this.context)return;let t=e.contextTarget??e.composedPath()[0];t!==this.host&&(e.stopPropagation(),this.addCallback(e.callback,t,e.subscribe))},this.onProviderRequest=e=>{if(e.context!==this.context||(e.contextTarget??e.composedPath()[0])===this.host)return;let t=new Set;for(let[e,{consumerHost:n}]of this.subscriptions)t.has(e)||(t.add(e),n.dispatchEvent(new eE(this.context,n,e,!0)));e.stopPropagation()},this.host=e,void 0!==t.context?this.context=t.context:this.context=t,this.attachListeners(),this.host.addController?.(this)}attachListeners(){this.host.addEventListener("context-request",this.onContextRequest),this.host.addEventListener("context-provider",this.onProviderRequest)}hostConnected(){this.host.dispatchEvent(new ej(this.context,this.host))}}function eI({context:e}){return(t,n)=>{let i=new WeakMap;if("object"==typeof n)return{get(){return t.get.call(this)},set(e){return i.get(this).setValue(e),t.set.call(this,e)},init(t){return i.set(this,new eP(this,{context:e,initialValue:t})),t}};{let r;t.constructor.addInitializer(t=>{i.set(t,new eP(t,{context:e}))});let o=Object.getOwnPropertyDescriptor(t,n);if(void 0===o){let e=new WeakMap;r={get(){return e.get(this)},set(t){i.get(this).setValue(t),e.set(this,t)},configurable:!0,enumerable:!0}}else{let e=o.set;r={...o,set(t){i.get(this).setValue(t),e?.call(this,t)}}}return void Object.defineProperty(t,n,r)}}}function e$({context:e,subscribe:t}){return(n,i)=>{"object"==typeof i?i.addInitializer(function(){new eA(this,{context:e,callback:e=>{n.set.call(this,e)},subscribe:t})}):n.constructor.addInitializer(n=>{new eA(n,{context:e,callback:e=>{n[i]=e},subscribe:t})})}}let eN=e=>(...t)=>({_$litDirective$:e,values:t});class eL{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}let eD=eN(class extends eL{constructor(e){if(super(e),1!==e.type||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){for(let n in this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e))),t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let i=!!t[e];i===this.st.has(e)||this.nt?.has(e)||(i?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return X}}),eH=e=>e??G,{I:eR}={M:O,P:j,A:P,C:1,L:en,R:eo,D:H,V:er,I:es,H:ea,N:ec,U:eh,B:el,F:eu},eB=e=>void 0===e.strings,eV=(e,t)=>{let n=e._$AN;if(void 0===n)return!1;for(let e of n)e._$AO?.(t,!1),eV(e,t);return!0},eF=e=>{let t,n;do{if(void 0===(t=e._$AM))break;(n=t._$AN).delete(e),e=t}while(0===n?.size)},eU=e=>{for(let t;t=e._$AM;e=t){let n=t._$AN;if(void 0===n)t._$AN=n=new Set;else if(n.has(e))break;n.add(e),eJ(t)}};function eW(e){void 0!==this._$AN?(eF(this),this._$AM=e,eU(this)):this._$AM=e}function eq(e,t=!1,n=0){let i=this._$AH,r=this._$AN;if(void 0!==r&&0!==r.size){if(t){if(Array.isArray(i))for(let e=n;e<i.length;e++)eV(i[e],!1),eF(i[e]);else null!=i&&(eV(i,!1),eF(i))}else eV(this,e)}}let eJ=e=>{2==e.type&&(e._$AP??=eq,e._$AQ??=eW)};class eZ extends eL{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,n){super._$AT(e,t,n),eU(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(eV(this,e),eF(this))}setValue(e){if(eB(this._$Ct))this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}let eY=()=>new eQ;class eQ{}let eX=new WeakMap,eG=eN(class extends eZ{render(e){return G}update(e,[t]){let n=t!==this.G;return n&&this.rt(void 0),(n||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),G}rt(e){if(void 0!==this.G){if(this.isConnected||(e=void 0),"function"==typeof this.G){let t=this.ht??globalThis,n=eX.get(t);void 0===n&&(n=new WeakMap,eX.set(t,n)),void 0!==n.get(this.G)&&this.G.call(this.ht,void 0),n.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}}get lt(){return"function"==typeof this.G?eX.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});function eK(e,t,n){return e?t(e):n?.(e)}let e0=c`
	.discord-media-attachment-non-visual-media-item-container {
		justify-self: start;
		align-self: start;
		margin-top: 8px;
		max-width: 100%;
		display: flex;
		flex-direction: column;
		position: relative;
	}

	.discord-media-attachment-mosaic-item-media {
		border-radius: 2px;
		display: flex;
		flex-flow: row nowrap;
		height: 100%;
		max-height: inherit;
		max-width: 100%;
		position: relative;
	}

	.discord-media-attachment-controls {
		width: 100%;
		display: flex;
		align-items: center;
		margin-top: 4px;
		background-color: hsl(0 calc(1 * 0%) 0% / 0.6);
		border-radius: 3px;
	}

	.discord-media-attachment-video-button {
		margin-right: 8px;
	}

	.discord-media-attachment-control-icon {
		display: block;
		width: 24px;
		height: 24px;
		padding: 4px;
		cursor: pointer;
		flex: 0 0 auto;
		opacity: 0.6;
	}

	.discord-media-attachment-duration-time-wrapper {
		flex: 0 0 auto;
		margin: 4px;
		height: 12px;
	}

	.discord-media-attachment-duration-time-display {
		font-weight: 500;
		display: inline-block;
		font-family:
			'gg mono', 'Source Code Pro', Consolas, 'Andale Mono WT', 'Andale Mono', 'Lucida Console', 'Lucida Sans Typewriter', 'DejaVu Sans Mono',
			'Bitstream Vera Sans Mono', 'Liberation Mono', 'Nimbus Mono L', Monaco, 'Courier New', Courier, monospace;
		font-size: 12px;
		line-height: 12px;
		vertical-align: text-top;
	}

	.discord-media-attachment-duration-time-separator {
		margin: 0 2px;
	}

	.discord-media-attachment-non-visual-media-item-container:hover .discord-button-download-attachment {
		display: block !important;
	}

	.discord-button-download-attachment {
		display: none;
		position: absolute;
		top: -8px;
		right: -8px;
		border-radius: 5px;
		outline: color-mix(in oklab, hsl(220 calc(1 * 6.5%) 18% / 1) 100%, black 0%);
		background-color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%);
	}

	.discord-link-download-attachment {
		color: color-mix(in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%);
		display: flex;
	}

	.discord-icon-download {
		padding: 6px;
	}
`;var e1=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},e3=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let e8=(()=>{let e,t,n,i,r,o,s,a,l=em,c=[],h=[],u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[];return class extends l{static{let M="function"==typeof Symbol&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;e=[ew()],t=[ew()],n=[ew()],i=[ew()],r=[ew()],o=[ew()],s=[ew()],a=[ew()],e1(this,null,e,{kind:"accessor",name:"currentPlaybackPosition",static:!1,private:!1,access:{has:e=>"currentPlaybackPosition"in e,get:e=>e.currentPlaybackPosition,set:(e,t)=>{e.currentPlaybackPosition=t}},metadata:M},c,h),e1(this,null,t,{kind:"accessor",name:"totalMediaDuration",static:!1,private:!1,access:{has:e=>"totalMediaDuration"in e,get:e=>e.totalMediaDuration,set:(e,t)=>{e.totalMediaDuration=t}},metadata:M},u,d),e1(this,null,n,{kind:"accessor",name:"isPlaying",static:!1,private:!1,access:{has:e=>"isPlaying"in e,get:e=>e.isPlaying,set:(e,t)=>{e.isPlaying=t}},metadata:M},f,p),e1(this,null,i,{kind:"accessor",name:"raf",static:!1,private:!1,access:{has:e=>"raf"in e,get:e=>e.raf,set:(e,t)=>{e.raf=t}},metadata:M},m,g),e1(this,null,r,{kind:"accessor",name:"isMuted",static:!1,private:!1,access:{has:e=>"isMuted"in e,get:e=>e.isMuted,set:(e,t)=>{e.isMuted=t}},metadata:M},v,b),e1(this,null,o,{kind:"accessor",name:"currentVolume",static:!1,private:!1,access:{has:e=>"currentVolume"in e,get:e=>e.currentVolume,set:(e,t)=>{e.currentVolume=t}},metadata:M},y,x),e1(this,null,s,{kind:"accessor",name:"hasEnded",static:!1,private:!1,access:{has:e=>"hasEnded"in e,get:e=>e.hasEnded,set:(e,t)=>{e.hasEnded=t}},metadata:M},w,k),e1(this,null,a,{kind:"accessor",name:"hasRunUpdate",static:!1,private:!1,access:{has:e=>"hasRunUpdate"in e,get:e=>e.hasRunUpdate,set:(e,t)=>{e.hasRunUpdate=t}},metadata:M},_,z),M&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:M})}mediaComponentRef=eY();seekSliderRef=eY();volumeControlRef=eY();volumeControlInputRef=eY();#e=e3(this,c,"0:00");get currentPlaybackPosition(){return this.#e}set currentPlaybackPosition(e){this.#e=e}#t=(e3(this,h),e3(this,u,""));get totalMediaDuration(){return this.#t}set totalMediaDuration(e){this.#t=e}#n=(e3(this,d),e3(this,f,!1));get isPlaying(){return this.#n}set isPlaying(e){this.#n=e}#i=(e3(this,p),e3(this,m,null));get raf(){return this.#i}set raf(e){this.#i=e}#r=(e3(this,g),e3(this,v,!1));get isMuted(){return this.#r}set isMuted(e){this.#r=e}#o=(e3(this,b),e3(this,y,1));get currentVolume(){return this.#o}set currentVolume(e){this.#o=e}#s=(e3(this,x),e3(this,w,!1));get hasEnded(){return this.#s}set hasEnded(e){this.#s=e}#a=(e3(this,k),e3(this,_,!1));get hasRunUpdate(){return this.#a}set hasRunUpdate(e){this.#a=e}calculateTime(e){let t=Math.floor(e%60),n=t<10?`0${t}`:`${t}`;return`${Math.floor(e/60)}:${n}`}displayMediaDuration(){this.mediaComponentRef.value&&(this.totalMediaDuration=this.calculateTime(this.mediaComponentRef.value.duration))}setSliderMax(){this.mediaComponentRef.value&&this.seekSliderRef.value&&(this.seekSliderRef.value.max=Math.floor(this.mediaComponentRef.value.duration).toString())}displayBufferedAmount(){if(this.mediaComponentRef.value&&this.seekSliderRef.value){let e=this.mediaComponentRef.value.buffered.length-1;if(e>=0){let t=Math.floor(this.mediaComponentRef.value.buffered.end(e));this.style.setProperty("--buffered-width",`${t/Number(this.seekSliderRef.value.max)*100}%`)}}}whilePlaying=(e3(this,z),()=>{if(this.mediaComponentRef.value&&this.seekSliderRef.value){this.seekSliderRef.value.value=Math.floor(this.mediaComponentRef.value.currentTime).toString();let e=Number(this.seekSliderRef.value.value);this.currentPlaybackPosition=this.calculateTime(e),this.style.setProperty("--seek-before-width",`${e/Number(this.seekSliderRef.value.max)*100}%`),this.raf=requestAnimationFrame(this.whilePlaying)}});handleEnded(){this.mediaComponentRef.value&&(this.mediaComponentRef.value.pause(),null!==this.raf&&cancelAnimationFrame(this.raf),this.isPlaying=!1,this.hasEnded=!0)}handleClickPlayPauseIcon=()=>{this.mediaComponentRef.value&&(this.hasEnded&&(this.hasEnded=!1),this.isPlaying?(this.mediaComponentRef.value.pause(),null!==this.raf&&cancelAnimationFrame(this.raf),this.isPlaying=!1):(this.mediaComponentRef.value.play(),requestAnimationFrame(this.whilePlaying),this.isPlaying=!0))};handleSpaceToPlayPause=e=>{"Space"===e.code&&(e.preventDefault(),e.stopPropagation(),this.handleClickPlayPauseIcon())};handleClickMuteIcon(){this.mediaComponentRef.value&&(this.isMuted?(this.mediaComponentRef.value.muted=!1,this.isMuted=!1):(this.mediaComponentRef.value.muted=!0,this.isMuted=!0))}handleSeekSliderInput(e){let t=e.target;this.style.setProperty("--seek-before-width",`${Number(t.value)/Number(t.max)*100}%`),this.seekSliderRef.value&&(this.currentPlaybackPosition=this.calculateTime(Number(this.seekSliderRef.value.value))),this.mediaComponentRef.value&&!this.mediaComponentRef.value.paused&&null!==this.raf&&cancelAnimationFrame(this.raf)}handleSeekSliderChange=()=>{this.mediaComponentRef.value&&this.seekSliderRef.value&&(this.mediaComponentRef.value.currentTime=Number(this.seekSliderRef.value.value),this.mediaComponentRef.value.paused||requestAnimationFrame(this.whilePlaying))};handleVolumeSliderInput(e){let{value:t}=e.target;if(this.mediaComponentRef.value){let e=Number(t)/100;this.currentVolume=e,this.mediaComponentRef.value.volume=e}}handleVolumeVerticalEnter(){this.volumeControlRef.value&&this.style.setProperty("--volume-slider-opacity","1")}handleVolumeVerticalLeave(){this.volumeControlRef.value&&this.style.setProperty("--volume-slider-opacity","0")}handleVolumeVerticalFocus(){this.handleVolumeVerticalEnter(),this.addEventListener("keydown",this.handleVolumeControlKeyboard)}handleVolumeVerticalBlur(){this.handleVolumeVerticalLeave(),this.removeEventListener("keydown",this.handleVolumeControlKeyboard)}handleVolumeControlKeyboard(e){let t=0;"ArrowDown"===e.code?t=-.1:"ArrowUp"===e.code&&(t=.1),0!==t&&this.adjustVolume(t,e)}adjustVolume(e,t){t.preventDefault(),t.stopPropagation();let n=this.currentVolume+e;n<.1?n=0:n>1&&(n=1),this.mediaComponentRef.value&&this.volumeControlInputRef.value&&(this.currentVolume=n,this.mediaComponentRef.value.volume=n,this.volumeControlInputRef.value.value=(100*n).toString())}mediaMetadataLoaded=()=>{this.mediaComponentRef.value&&(this.displayMediaDuration(),this.setSliderMax(),this.displayBufferedAmount())};shouldUpdate(e){return(!e.has("hasRunUpdate")||1!==e.size)&&super.shouldUpdate(e)}firstUpdated(e){this.hasRunUpdate||(this.mediaComponentRef.value&&(this.mediaComponentRef.value.readyState>0?(this.displayMediaDuration(),this.setSliderMax(),this.displayBufferedAmount()):this.mediaComponentRef.value.addEventListener("loadedmetadata",this.mediaMetadataLoaded)),this.hasRunUpdate=!0,super.firstUpdated(e))}disconnectedCallback(){super.disconnectedCallback(),this.mediaComponentRef.value?.removeEventListener("loadedmetadata",this.mediaMetadataLoaded)}}})(),e4=c`
	.discord-media-attachment-horizontal {
		width: 100%;
		display: flex;
		align-self: stretch;
	}

	.discord-media-attachment-media-bar-interaction {
		position: relative;
		flex: 1 1 auto;
		align-self: stretch;
		display: flex;
		align-items: center;
		cursor: pointer;
		margin: 0 7px;
	}

	.discord-media-attachment-playback-control {
		position: relative;
		flex: 1 1 auto;
		height: 6px;
		background-color: hsl(210 calc(1 * 9.3%) 78.8% / 0.3);
	}

	.discord-media-attachment-playback-control:hover {
		box-shadow: 0 1px 1px hsl(0 calc(1 * 0%) 0% / 0.3);
	}

	.discord-media-attachment-playback-control::before {
		background-color: hsl(210 calc(1 * 9.3%) 78.8% / 0.3);
		left: -3px;
		border-radius: 3px 0 0 3px;
		content: '';
		position: absolute;
		top: 0;
		height: 100%;
		width: 3px;
		z-index: 1;
	}

	input[type='range'].discord-media-attachment-playback-control::-webkit-slider-runnable-track {
		width: 2.47264%;
		height: 100%;
		cursor: pointer;
		opacity: 1;
		background: linear-gradient(to right, hsl(199 100% calc(1 * 69%) / 1) var(--buffered-width));
	}

	input[type='range'].discord-media-attachment-playback-control::before {
		position: absolute;
		content: '';
		top: 0;
		width: var(--seek-before-width);
		height: 100%;
		z-index: 3;
		background-color: hsl(199 100% calc(1 * 69%) / 1);
		cursor: pointer;
	}

	input[type='range'].discord-media-attachment-playback-control::-webkit-slider-thumb {
		position: relative;
		cursor: pointer;
		border-radius: 3px;
		width: auto;
		height: 18px;
		line-height: 18px;
		text-align: center;
		font-weight: 600;
		font-size: 12px;
		color: hsl(0 calc(1 * 0%) 97.6% / 1);
		opacity: 1;
		transition: opacity.2s ease-out;
		pointer-events: none;
		-webkit-appearance: none;
		box-sizing: content-box;
		background-color: hsl(0 calc(1 * 0%) 0% / 1);
		margin: -5px 0 0 0;
		z-index: 4;
	}

	input[type='range'].discord-media-attachment-playback-control:active::-webkit-slider-thumb {
		transform: scale(1.2);
		filter: brightness(85%);
	}

	input[type='range'].discord-media-attachment-playback-control::-moz-range-track {
		width: 2.47264%;
		height: 100%;
		cursor: pointer;
		opacity: 1;
		background: linear-gradient(to right, hsl(199 100% calc(1 * 69%) / 1) var(--buffered-width));
	}

	input[type='range'].discord-media-attachment-playback-control::-moz-range-progress {
		background-color: hsl(199 100% calc(1 * 69%) / 1);
	}

	input[type='range'].discord-media-attachment-playback-control::-moz-focus-outer {
		border: 0;
	}

	input[type='range'].discord-media-attachment-playback-control::-moz-range-thumb {
		border-radius: 50%;
		position: relative;
		cursor: pointer;
		line-height: 18px;
		text-align: center;
		font-weight: 600;
		font-size: 12px;
		opacity: 1;
		transition: opacity.2s ease-out;
		pointer-events: none;
		-webkit-appearance: none;
		box-sizing: content-box;
		background: #007db5;
		margin: -5px 0 0 0;
	}

	input[type='range'].discord-media-attachment-playback-control:active::-moz-range-thumb {
		transform: scale(1.2);
		filter: brightness(85%);
	}
`,e5=c`
	.discord-media-attachment-flex {
		display: flex;
	}

	.discord-media-attachment-flex-container {
		justify-content: flex-end;
		align-items: center;
		flex-direction: column;
		display: flex;
		position: relative;
	}

	.discord-media-attachment-button-slider {
		margin-bottom: 4px;
		margin-left: -4px;
		position: absolute;
		bottom: calc(100% + 16px);
		left: -78px;
		right: 0;
		height: 50px;
		opacity: var(--volume-slider-opacity);
		-webkit-app-region: no-drag;
	}

	.discord-media-attachment-volume-vertical {
		display: flex;
		align-items: center;
		transform-origin: top;
		transform: rotate(270deg);
		height: 54px;
		width: 140px;
	}

	.discord-media-attachment-button {
		cursor: pointer;
		line-height: 0;
		width: auto;
		background: transparent;
		color: currentColor;
		border: 0;
		padding: 0;
		margin: 0;
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		box-sizing: border-box;
		border-radius: 3px;
		font-size: 14px;
		font-weight: 500;
		-webkit-user-select: none;
		-moz-user-select: none;
		user-select: none;
	}

	.discord-media-attachment-button-content {
		--custom-button-link-underline-offset: 1px;
		--button--underline-color: transparent;
		--custom-button-link-underline-width: 1px;
		--custom-button-link-underline-stop: calc(var(--custom-button-link-underline-width) + var(--custom-button-link-underline-offset));

		background-image: linear-gradient(
			to top,
			transparent,
			transparent var(--custom-button-link-underline-offset),
			var(--button--underline-color) var(--custom-button-link-underline-offset),
			var(--button--underline-color) var(--custom-button-link-underline-stop),
			transparent var(--custom-button-link-underline-stop)
		);
	}

	.discord-media-attachment-button-control-icon {
		display: block;
		width: 24px;
		height: 24px;
		padding: 4px;
		cursor: pointer;
		flex: 0 0 auto;
		opacity: 0.6;
	}

	.discord-media-attachment-volume-slider {
		position: relative;
		height: 6px;
		background-color: hsl(210 calc(1 * 9.3%) 78.8% / 0.3);
		width: 88px;
	}

	.discord-media-attachment-volume-slider:hover {
		box-shadow: 0 1px 1px hsl(0 calc(1 * 0%) 0% / 0.3);
	}

	.discord-media-attachment-volume-slider::before {
		background-color: hsl(210 calc(1 * 9.3%) 78.8%/0.3);
		left: 0px;
		border-radius: 3px 0 0 3px;
		content: '';
		position: absolute;
		top: 0;
		height: 6px;
		width: 100%;
		z-index: 3;
	}

	input[type='range'].discord-media-attachment-volume-slider::-webkit-slider-runnable-track {
		background-color: hsl(210 calc(1 * 9.3%) 78.8%/0.3);
		height: 2.47264%;
		width: 100%;
		cursor: grab;
		border-radius: 8px;
	}

	input[type='range'].discord-media-attachment-volume-slider::-webkit-slider-thumb {
		position: relative;
		bottom: 8px;
		z-index: 4;
	}

	input[type='range'].discord-media-attachment-volume-slider:active::-webkit-slider-thumb {
		transform: scale(1.2);
		filter: brightness(85%);
	}
`;class e2 extends eZ{host;element;prevData={};eventData={};render(e){return G}update(e,[t]){this.element!==e.element&&(this.element=e.element),this.host=e.options?.host??this.element,this.apply(t),this.groom(t),this.prevData={...t}}apply(e){if(!e)return;let{prevData:t,element:n}=this;for(let[i,r]of Object.entries(e)){if(r===t[i])continue;let e=i.slice(1);switch(i[0]){case"@":this.eventData[e]=r,this.applyEvent(e,r);break;case".":n[e]=r;break;case"?":r?n.setAttribute(e,""):n.removeAttribute(e);break;default:null===r?n.removeAttribute(i):n.setAttribute(i,String(r))}}}groom(e){let{prevData:t,element:n}=this;if(t)for(let[i,r]of Object.entries(t)){let t=i.slice(1);if(!e||!(i in e)&&n[t]===r)switch(i[0]){case"@":this.groomEvent(t,r);break;case".":n[t]=void 0;break;case"?":n.removeAttribute(t);break;default:n.removeAttribute(i)}}}applyEvent(e,t){let{prevData:n,element:i}=this;this.eventData[e]=t,n[e]&&i.removeEventListener(e,this,t),i.addEventListener(e,this,t)}groomEvent(e,t){let{element:n}=this;Reflect.deleteProperty(this.eventData,e),n.removeEventListener(e,this,t)}handleEvent(e){let t=this.eventData[e.type];"function"==typeof t?t.call(this.host,e):t.handleEvent(e)}disconnected(){let{eventData:e,element:t}=this;for(let[n,i]of Object.entries(e)){let e=n.slice(1);t.removeEventListener(e,this,i)}}reconnected(){let{eventData:e,element:t}=this;for(let[n,i]of Object.entries(e)){let e=n.slice(1);t.addEventListener(e,this,i)}}}let e7=eN(e2),e6=Q`
	<path d="M3.063.875v.438h.875V.875zm.875-.438v.438h1.75V.438zm1.75.438v.438h.438V.875zm.438.438v.438h.438v-.438zm.438.438v2.188h.438V1.75zm-.438 2.188v.875h.438v-.876zm-.438.875v.438h.438v-.438zm-.875.438v.438h.875v-.438zm-.875.438v.438h.875V5.69zm-.875.438v.438h.875v-.438z" fill="#000"/>
	<path d="M6.563 1.75h-.438v-.437h-.438V.875H3.938v.438h-.875V.875h-1.75v.438H.875v.438H.438v2.188h.438v.875h.438v.438h.875v.438h.875v.438h.875V5.69h.875v-.438h.875v-.438h.438v-.876h.438z" fill="#ff7fc0"/>
	<path d="M6.563 1.75h-.438v2.188h.438zm-.438 2.188h-.438v.875h.438zm-4.812 0H.875v.875h.438zm4.375.875h-.875v.438h.875zm-.875.438h-.875v.438h.875zm-.875.438h-.875v.438h.875zm-.875-.438h-.875v.438h.875zm-.875-.438h-.875v.438h.875z" fill="#ff1b90"/>
	<path d="M1.313.438v.438h1.75V.438zM.875.875v.438h.438V.875zm-.437.438v.438h.438v-.438zM0 1.75v2.188h.438V1.75zm.438 2.188v.875h.438v-.875zm.438.875v.438h.438v-.438zm.438.438v.438h.875v-.438zm.875.438v.438h.875v-.438z" fill="#000"/>
	<path d="M1.313.875v.438h1.75V.875zm2.625 0v.438h1.75V.875zm-.875.438v.438h.875v-.438z" fill="#f0f0f0"/>
	<path opacity=".6" d="M4.813 2.625v-.437h-.875v.438h-.875v-.438h-.875v.438H1.75v1.313h.438v.438h.879v.438h.875v-.438h.871v-.439h.438V2.625z" fill="#fff"/>
	<path d="M5.688 1.313v.438h.438v-.438zm-4.813 0v.438h.438v-.438zm.438.438v.438h.438V1.75zM.438 1.75v.875h.438V1.75z" fill="#f0f0f0"/>
`,e9=Q`
	<path d="M5.688 3.5v.438H5.25v.438h-.438V1.313h-.438V.875h-.436V.438H3.5v6.125h2.625v-.438H5.25v-.438h.438v-.438h.438v-.438h.438V3.5z" fill="#b79cf8"/>
	<path d="M3.063.438v.438h-.438v.438h-.437v3.5h-.875v-.438H.438v1.75h.438v.438h2.625V.438z" fill="#ff7fc0"/>
	<path d="M3.938 0h-.875v.438h.875zm-.875.438h-.438v.438h.438z" fill="#000"/>
	<path d="M3.938.438h-.875v.438h.875zm-.875.437h-.438v.438h.438zm0 1.75h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M2.188 5.25H1.75v.438h.438z" fill="#ffa5d3"/>
	<path d="M2.625 5.25h-.437v.438h.438zm-1.75.438H.438v.438h.438zm2.625.438H.875v.438H3.5z" fill="#ff1c90"/>
	<path d="M1.75 5.688h-.437v.438h.438zm-.438-.438H.875v.438h.438zm1.313-.875V3.5h-.437v1.313h.438v1.313h.438v-1.75zm.438-3.5v1.313h-.438v.438h.438v1.313h.438V.875z" fill="#ffa5d3"/>
	<path d="M6.125 3.5h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-3.5.875h-.874v.438h.875zm-.875-.438H.438v.438h.875z" fill="#f0f0f0"/>
	<path d="M.875 5.25v-.875H.438v.875z" fill="#f0f0f0"/>
	<path d="M4.813 1.313h-.438v.438h.438z" fill="#cdbafa"/>
	<path d="M2.625 1.313h-.437v1.313h.438z" fill="#f0f0f0"/>
	<path d="M4.375.438h-.437v.438h.438zm.438.438h-.438v.438h.438zM2.625 4.814h-.437v.438h.438zm3.938 0h-.438v.438h.438zm-.875.438v.438H5.25v.438h.875v-.875zm.438.875v.438H.875v.438h5.688v-.875zM.875 6.125H.438v.438h.438zM7 3.062H5.687V3.5H7zm-5.687.876H0v.438h1.313z" fill="#000"/>
	<path d="M.438 6.125V3.938H0v2.188zm6.563-1.313V3.5h-.438v1.313zM2.625.875h-.437v.438h.438zm-.875.438v3.063h-.437v.438h.875V1.313zm3.5 2.188V1.313h-.438v3.063h.438v-.438h.438V3.5z" fill="#000"/>
	<path d="M3.938.875H3.5v.875h.438zm.438 1.75V1.75h-.438V3.5h.438v.438h.438V2.625zm.875 1.75h-.438v.438h.438zm-1.313 0H3.5v1.313h.438zm.875 1.313h-.438v.438h.438zm0-.875h-.438v.438h.438zm.438.438h-.438v.438h.438z" fill="#cdbafa"/>
	<path d="M5.25 6.125v-.438h-.438v.438H3.5v.438h2.625v-.438zm.438-.875H5.25v.438h.438zm.438-.438h-.438v.438h.438z" fill="#816bee"/>
`,te=Q`
	<path d="M4.375 1.75v-.437h-.437V.438h-.875v.875h-.438v.438h-.437v.438h.438v.438h.438v.438h.875v-.44h.438v-.437h.438V1.75z" fill="#47baff"/>
	<path d="M4.375 5.25v.438h-.437v.875h-.875v-.875h-.438V5.25h-.437v-.438h.438v-.438h.438v-.436h.875v.438h.438v.438h.438v.438z" fill="#ff2c52"/>
	<path d="M3.063 0v.438h.875V0z" fill="#000"/>
	<path d="M3.063.438v.438h.875V.438z" fill="#f0f0f0"/>
	<path d="M3.063 2.625v.438h.875v-.438z" fill="#4282d8"/>
	<path d="M3.063.438h-.438v.875h.438zM.438 3.063H0v.875h.438zm.875 0v-.438H.438v.438zm1.313-1.75h-.438v.438h.438z" fill="#000"/>
	<path d="M2.625 1.75h-.437v.438h.438zm.438-.438h-.438v.438h.438zm0 2.625v.438h.875v-.437z" fill="#f0f0f0"/>
	<path d="M3.063 6.125v.438h.875v-.438zm0-.875h-.438v.438h.438zm-.438-.438h-.437v.438h.438z" fill="#be0351"/>
	<path d="M3.063 4.375h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M3.938 5.688h.438V5.25h-.438zm.438-.438h.438v-.438h-.438zm-.438-.438h.438v-.438h-.438z" fill="#be0351"/>
	<path d="M3.5 1.75h-.437v.438h.438z" fill="#f0f0f0"/>
	<path d="M4.375 2.188h-.437v.438h.438zm.438-.438h-.438v.438h.438z" fill="#4282d8"/>
	<path d="M5.25 4.375h.438v-.437h.875v-.875h-.875v-.438H5.25v-.437h-.438v.438h-.438v.438h-.436v.875h.438v.438h.438v.438h.438z" fill="#C7C7C7"/>
	<path d="M6.563 3.063h-.438v.875h.438z" fill="#707070"/>
	<path d="M5.25 2.625v-.437h-.438v.438zm-.438.438v-.438h-.438v.438z" fill="#fff"/>
	<path d="M4.813 4.375v-.437h-.438v.438zm-.438-.438V3.5h-.437v.438zm1.313.438v-.437H5.25v.438zm-.438.438v-.438h-.438v.438z" fill="#707070"/>
	<path d="M1.75 4.375h-.437v-.437H.438v-.875h.875v-.438h.438v-.437h.438v.438h.438v.438h.438v.875h-.44v.438h-.437v.438H1.75z" fill="#C7C7C7"/>
	<path d="M.438 3.938h.438v-.875H.438z" fill="#fff"/>
	<path d="M2.625 3.938h.438v-.875h-.438z" fill="#707070"/>
	<path d="M2.188 2.625v-.437H1.75v.438zm-.438.438v-.438h-.437v.438zm.438.438v-.438H1.75v.438z" fill="#fff"/>
	<path d="M2.625 4.375v-.437h-.437v.438zm-.438.438v-.438H1.75v.438z" fill="#707070"/>
	<path d="M2.188 1.75H1.75v.438h.438zm.438.438h-.438v.438h.438zm.438.438h-.439v.438h.438zm.875.438h-.876v.875h.875zm.438.875h-.439v.438h.438zm.438.438h-.438v.438h.438zM1.75 2.188h-.437v.438h.438zm2.188 4.813v-.438h-.875v.438zm-.875-1.313h-.438v.875h.438zM.438 3.938v.438h.875v-.438zm2.188 1.313h-.438v.438h.438zm-.438-.438H1.75v.438h.438zm-.438-.438h-.437v.438h.438zm2.188-3.063h.438V.438h-.438zm2.625 2.625h.438v-.874h-.438zm0-.875v-.437h-.875v.438zM4.375 1.749h.438v-.436h-.438zm.438.438h.438V1.75h-.438zm-.438.438h.438v-.437h-.438zm-.437.438h.438v-.438h-.438zM2.625 4.376h.438v-.438h-.438zm-.438.438h.438v-.438h-.437z" fill="#000"/>
	<path d="M4.813 2.188h.438V1.75h-.438zm.438.438h.438v-.438h-.438zM3.938 6.564h.438v-.875h-.438zm1.75-2.625v.438h.875v-.439zm-1.313 1.75h.438v-.438h-.438zm.438-.438h.438v-.438h-.438zm.438-.438h.438v-.438h-.438z" fill="#000"/>
`,tt=Q`
	<path d="M6.125 3.063v-.438h-.438v.438H4.374v-.438h-.436V1.313h.438V.875H3.063v1.75h-.438v.438H.438v.875h.438v.438h.438v-.438h1.313v.438h.438v1.313h-.44v.438h.438v.438h.875v-.438h.438v-.438h-.438V4.376h.438v-.438h1.313v.438h.438v-.438h.438v-.875z" fill="#ffb84b"/>
	<path d="M3.938 0h-.875v.438h.875zM2.625.875H1.313v.438h1.313zm-1.312.438H.875v1.313h.438zm1.75 0h-.438v1.313h.438zm1.313 0h-.438v1.313h.438zm1.75 0h-.438v1.313h.438zM5.688.875H4.375v.438h1.313zm-3.063 1.75H1.313v.438h1.313zm3.063 0H4.375v.438h1.313zM3.063.438h-.438v.438h.438z" fill="#000"/>
	<path d="M2.625 1.313h-.437v.438h.438zm-.437.437H1.75v.438h.438zm3.5-.438H5.25v.438h.438zm-.438.438h-.438v.438h.438zm.438 2.625H5.25v.438h.438zm-.438.438h-.438v.438h.438zm-2.625-.438h-.437v.438h.438zm-.438.438H1.75v.438h.438z" fill="#57595f"/>
	<path d="M4.375.438h-.437v.438h.438zM.438 3.063H0v.875h.438z" fill="#000"/>
	<path d="M2.188 1.75v.438h-.875v.438h1.313V1.75zm3.063 0v.438h-.875v.438h1.313V1.75zM2.188 4.813v.438h-.875v.438h1.313v-.875zm3.063 0v.438h-.875v.438h1.313v-.875z" fill="#35363a"/>
	<path d="M.875 3.938H.438v.438h.438zm0-1.313H.438v.438h.438zM7 3.063h-.438v.875H7z" fill="#000"/>
	<path d="M6.563 3.063h-.438v.875h.438z" fill="#ba3500"/>
	<path d="M.875 3.063H.438v.875h.438z" fill="#f0f0f0"/>
	<path d="M6.563 2.625h-.438v.438h.438zm0 1.313h-.438v.438h.438z" fill="#000"/>
	<path d="M6.125 3.938h-.438v.438h.438zm-3.062 0h-.438v.438h.438zm-1.75 0H.875v.438h.438zm3.063 0h-.438v.438h.438z" fill="#ba3500"/>
	<path d="M3.938 6.563h-.875v.438h.875zm-1.313-.875H1.313v.438h1.313zM1.312 4.375H.875v1.313h.438zm1.75 0h-.437v1.313h.438zm1.313 0h-.437v1.313h.438zm1.75 0h-.438v1.313h.438zm-.438 1.313H4.374v.438h1.313zm-3.062-1.75H1.313v.438h1.313zm3.063 0H4.375v.438h1.313z" fill="#000"/>
	<path d="M2.625 3.5H1.313v.438h1.313zm3.063 0H4.375v.438h1.313z" fill="#ba3500"/>
	<path d="M3.063 6.125h-.438v.438h.438zm1.313 0h-.438v.438h.438z" fill="#000"/>
	<path d="M3.938 6.125h-.875v.438h.875z" fill="#ba3500"/>
	<path d="M3.938.438h-.875v.438h.875zm-.875.437h-.438v.438h.438V.438Z" fill="#f0f0f0"/>
	<path d="M4.375 5.688h-.437v.438h.438z" fill="#ba3500"/>
	<path d="M2.188 1.313h-.875v.875h.438V1.75h.438zm3.063 0h-.875v.875h.438V1.75h.438zM2.188 4.376h-.875v.875h.438v-.438h.438zm3.063 0h-.875v.875h.438v-.438h.438z" fill="#d8d8d8"/>
	<path d="M3.938 2.188V1.75H3.5V.875h-.437v1.313zm0 .438H3.5v.438h-.437v.438h-.438v.438h.438v.875h.438v1.313h.438v-1.75H3.5V3.5h.875v-.437h-.437zm2.188.438h-.438v.438h.438zm-3.063-.439h-.438v.438h.438zm-1.75.438H.875v.438h.438zm.875 0H1.75v.438h.438z" fill="#fd6214"/>
`,tn=Q`
	<path d="M5.688 2.625V1.75H5.25V.438h-.438v.438h-.438v.438h-.436v.438H3.5v.438H1.313v.438H.875v.875H.438v1.75h.438v.438h.438v.438h.438v.438h3.5v-.438h.438v-.438h.438V2.625z" fill="#fd6214"/>
	<path d="M0 3.5v1.75h.438V3.5zm6.563.438v1.313h.438V3.938zm-.438-1.313v1.313h.438V2.625zm-.438-.875v.875h.438V1.75z" fill="#000"/>
	<path d="M6.125 3.938v1.313h.438V3.938zm-.438-1.313v1.313h.438V2.625zm-.438-.875v.875h.438V1.75z" fill="#ba3500"/>
	<path d="M.438 2.625V3.5h.438v-.875zm2.625-1.313h-.438v.438h.438zm.875 0H3.5v.438h.438zM3.5 1.75h-.437v.438h.438zm-2.625.438v.438h.438v-.438zM.437 5.251v.438h.438v-.438zm.438.438v.438h.438v-.438zm.438.438v.438h.438v-.438zm4.813-.875v.438h.438v-.438zm-.438.438v.438h.438V5.69zm-.438.438v.438h.438v-.438zm-3.5.438v.438h3.5v-.438zM1.313 1.75v.438h.438V1.75zm.438-.438v.438h.438v-.437zm.438-.438v.438h.438V.875zm1.75 0v.438h.438V.875zm.438-.438v.438h.438V.438zm.438-.438v.438h.438V0z" fill="#000"/>
	<path d="M4.813.438v.438h.438V.438zm-.438.438v.438h.438V.875zm-.437.437v.438h.438v-.438zM3.5 1.75v.438h.438V1.75zm-1.312-.437v.438h.438v-.438zm-.438.437v.438h.438V1.75zm.875 0v.438h.438V1.75z" fill="#f0f0f0"/>
	<path d="M2.188 1.75v.438h.438V1.75z" fill="#fd6214"/>
	<path opacity=".5" d="M4.813 1.75v.438h.438V1.75zm.438 2.188V3.5h-.438v-.875h-.438v.438h-.437v.438H2.625v-.438h-.437v.875h-.875v.875h.438v.875h.438v.438h2.625v-.438h.438v-.875h.438v-.875z" fill="#fff"/>
	<path d="M1.313 2.188v.438h.438v-.438zm-.438.437V3.5h.438v-.875zm.875.875v.438h.438V3.5z" fill="#f0f0f0"/>
	<path d="M.875 5.25v.438h.438V5.25zm.438.438v.438h.438v-.438zm3.938 0v.438h.438v-.438zm.438-.438v.438h.438V5.25zm-3.938.875v.438h3.5v-.438z" fill="#ba3500"/>
	<path d="M.438 3.5v.875h.438V3.5zm4.375.875h-.438v-.437h-1.75v.438h-.437v.875h.438v.438h1.75v-.438h.438z" fill="#f0f0f0"/>
	<path d="M5.25.438v1.313h.438V.438z" fill="#000"/>
`,ti=Q`
	<path d="M6.563.875h-.438V.438H4.812v1.313h-.438V.875h-.436V.438h-.875v.438h-.438v.875h-.437V.438H.875v.438H.438v1.75h.438v.438h.875v.438h.438v.875h.438v.438h.438v.438h.875v-.438h.438v-.438h.438V3.5h.438v-.437h.875v-.438h.438z" fill="#ff7fc0"/>
	<path d="M3.938 0h-.875v.438h.875zm-1.75 0H.875v.438h1.313zm3.938 0H4.813v.438h1.313zm.438.438h-.438v.438h.438zm.438.438h-.438v1.75h.438zM4.377.438h-.439v.438h.438v.875h.438V.438zm-2.189 0v1.313h.438V.875h.438V.438zm-1.313 0H.438v.438h.438zM.438.875H0v1.75h.438zm.438 1.75H.438v.438h.438zm.875.438H.875v.438h.875zm4.375 0h-.875v.438h.875zm.438-.438h-.438v.438h.438zM5.251 3.938V3.5h-.438v.875h1.75v-.437zM1.75 3.5v.438H.438v.438h1.75V3.5zm-1.313.875H0v1.75h.438zm.438 1.75H.438v.438h.438zm5.25.438H.875v.438h5.25zm.438-.438h-.438v.438h.438zm.438-1.75h-.438v1.75h.438zm-4.376 0h-.437v.438h.438zm.438.438h-.438v.438h.438zm1.313 0h-.438v.438h.438zm.438-.438h-.438v.438h.438zm-.875.875h-.876v.438h.875z" fill="#000"/>
	<path d="M4.813 4.375v.438h-.438v.438h-.437v.438h-.875v-.438h-.438v-.438h-.437v-.438H.438v1.75h.438v.438h5.25v-.438h.438v-1.75z" fill="#6be473"/>
	<path d="M1.75 5.25h-.437v.438h.438zm-.438-.438H.875v.438h.438zM5.25 6.125v-.438h-.438v.438h-.874v-.438h-.875v.438h-.875v-.438H1.75v.438H.875v.438h5.25v-.438zm.438-.875H5.25v.438h.438zm.438-.438h-.438v.438h.438zm.438.875h-.438v.438h.438z" fill="#008456"/>
	<path d="M2.625 3.938h-.437v.438h.438zm.438.438h-.438v.438h.438zm1.313 0h-.438v.438h.438zm.438-.438h-.438v.438h.438zm.438-.875h-.438v.438h.438zm.875-.438h-.438v.438h.438zm.438-.875h-.438v.875h.438zM3.94 4.813h-.877v.438h.875z" fill="#ff1c90"/>
	<path d="M4.375 5.25h-.437v.438h.438zm.438-.438h-.438v.438h.438zm.438-.438h-.438v.438h.438zm-4.813.001v.875h.438v-.438h1.313v-.438zm.438-3.5H.438v.875h.438zM2.189.437H.875v.438h1.313zm.875.438h-.439v.438h.438zm.875-.438h-.876v.438h.875zm1.313 0h-.438v.875h.438V.875h.875V.438z" fill="#f0f0f0"/>
`,tr=Q`
	<path d="M6.125 2.625v.438H4.812v-.438h-.438v-.437h-.436V.875h.438V.438H.438v.438h.875v.438h.438v.438h.875v.875h-.438v.438H1.75v.875h-.437v.875H.875v.875H.438v.875h1.313v-.438h.875v-.438h.438v-.438h.438v-.438h.875v-.438h.438v-.437h.438v.438h.438v.438h.438v.438h.438V2.625z" fill="#ffe361"/>
	<path d="M6.125 0H4.812v.438h1.313zM1.75 6.563H.438v.438h1.313zm.875-.438H1.75v.438h.875zM1.313.875H.438v.438h.875zm.438.875v.438h.438v.438h.438V1.75zm0 1.313h-.438v.875h.438zm-.438.875H.875v.875h.438zm-.438.875H.438v.875h.438zm-.438.875H0v.875h.438zm3.938-.875H3.5v.438h.875zm0-4.813H.438v.438h3.938z" fill="#000"/>
	<path d="M4.375.438H.438v.438h3.938z" fill="#f0f0f0"/>
	<path d="M6.125 2.625H4.812v.438h1.313zM4.812.437h-.438v.438h.438z" fill="#000"/>
	<path d="M4.813.875h-.438v.875h.438zM6.126.437H4.813v.438h1.313z" fill="#f0f0f0"/>
	<path d="M6.125 2.188H4.812v.438h1.313z" fill="#ba3500"/>
	<path d="M.438.438H0v.438h.438zm1.313.875h-.438v.438h.438zm.438 1.313H1.75v.438h.438zM6.564.438h-.438v.438h.438zm.438.438h-.438v1.313h.438z" fill="#000"/>
	<path d="M6.563.875h-.438v1.313h.438z" fill="#ba3500"/>
	<path d="M7 2.625h-.438V5.25H7z" fill="#000"/>
	<path d="M6.563 2.625h-.438V5.25h.438z" fill="#ffb84b"/>
	<path d="M6.563 2.188h-.438v.438h.438zM4.375.875h-.437v1.313h.438zm.438 1.313h-.438v.438h.438z" fill="#000"/>
	<path d="M4.813 1.75h-.438v.438h.438z" fill="#ba3500"/>
	<path d="M3.063 5.688h-.438v.438h.438z" fill="#000"/>
	<path d="M4.375 3.063v.438h-.437v.438H3.5v.438h-.437v.438h-.438v.438h-.437v.438H1.75v.438h.875v-.438h.438v-.438h.438v-.438h.875v-.438h.438V3.063zM1.75 6.126h-.437v.438h.438z" fill="#ffb84b"/>
	<path d="M3.5 5.25h-.437v.438h.438z" fill="#000"/>
	<path d="M2.188 3.063H1.75v.438h.438zm.438-.438h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M3.063 2.188h-.438v.438h.438zm.438-.438h-.438v.438h.438z" fill="#ffb84b"/>
	<path d="M2.625 3.5h-.437v.438h.438zm-.875.438h-.437v.438h.438zm-.438.875H.875v.438h.438zm-.438.875H.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M4.813 4.375h-.438v.438h.438zm.438-.438h-.438v.438h.438zm.438.438h-.438v.438h.438zm.438.438h-.438v.438h.438zm.438.438h-.438v.438h.438z" fill="#000"/>
	<path d="M6.125.875H4.812v1.313h1.313z" fill="#fd6214"/>
`,to=Q`
	<path d="M6.563 0.876V0.437H3.937v0.437H1.313v2.187H0.437v2.187h5.25v-2.186h0.876z" fill="#bcef42"/>
	<path d="M4.813 5.687v-0.437H2.187v0.437z" fill="#7fb134"/>
	<path d="M6.563 0.876V0.437H3.937v0.437zm-2.626 0.437V0.876H2.187v0.437z" fill="#fff"/>
	<path d="M1.313 4.813v0.437h0.876v-0.437zm4.376 -0.437h-0.437v0.876h0.437zm0.876 -2.187h-0.437v0.876h0.437zm-0.437 0.876h-0.437v1.313h0.437z" fill="#7fb134"/>
	<path d="M7 0.437h-0.437v2.626H7z" fill="#000"/>
	<path d="M1.313 3.937H0.876v2.626h0.437z" fill="#4a8359"/>
	<path d="M6.563 0H3.937v0.437h2.626zM4.813 5.687H2.187v0.437h2.626zM3.937 0.437H2.187v0.437h1.75zM2.187 0.876h-0.874v0.437h0.876zm-0.874 0.437H0.876v0.876h0.437zM0.437 3.063H0v2.187h0.437v1.313h0.437V5.25H0.437zh0.437v-0.876H0.437zm5.25 2.187h-0.876v0.437h0.876zm0.437 -0.876h-0.437v0.876h0.437zh0.437V3.063h-0.437zM1.75 5.687h0.437v-0.437h-0.874v1.313h0.437zm-0.437 0.876H0.876V7h0.437z" fill="#000"/>
	<path d="M0.876 3.063h0.437v-0.876H0.876zm-0.438 0.874h0.437v-0.874H0.437zm1.75 -2.626h-0.874v0.876h0.437v-0.437h0.437z" fill="#fff"/>
	<path d="M1.75 3.5h0.876v-0.437h-0.876zm0.876 -0.437h0.876v-0.437h-0.876zm0.876 -0.437h0.876v-0.438H3.5zm0.876 -0.437h0.437v-0.438h-0.437zm0.437 -0.437h0.437v-0.438H4.814z" fill="#4a8359"/>
	<path d="M2.187 1.75v0.437h0.437v-0.437z" fill="#fff"/>
	<path d="M1.313 3.5v0.437h0.437V3.5z" fill="#4a8359"/>
`,ts=Q`
	<path d="M2.188 2.625H1.75v.438H.875v.875H3.5v.875h-.437v.438h-.438v.438h-.437v.438H1.75v.438h.875v-.438h.438v-.438h.438v-.438h.438v-.438h.875v-.438h.438v-.437h.875v-.875H3.063v-.438h.438v-.437h.438V1.75h.438v-.437H3.5v.438h-.437v.438h-.875z" fill="#ffe361"/>
	<path d="M.438 3.063H0v.875h.438z" fill="#000"/>
	<path d="M.875 3.063H.438v.875h.438z" fill="#f0f0f0"/>
	<path d="M7 3.063h-.438v.875H7zm-5.687-.438H.438v.438h.875zm1.313-.875H1.75v.438h.875zm-.876.438h-.437v.438h.438z" fill="#000"/>
	<path d="M1.75 2.625h-.437v.438h.438zm.438-.438H1.75v.438h.438zm.438.438h-.438v.438h.438zm.438-.875h-.439v.438h.438zm.438-.438h-.439v.438h.438zm0 3.063h-.439v.438h.438zm-.438.438h-.439v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438H1.75v.438h.438zm-.438.438h-.437v.438h.438z" fill="#f0f0f0"/>
	<path d="M5.25.875h-.438v.438h.438zm.438 3.063H5.25v.438h.438zm-.438.438h-.438v.438h.438zm-.875.438h-.437v.438h.438zm-.438.438H3.5v.438h.438zm2.625-1.75h-.438v.438h.438z" fill="#ffb84b"/>
	<path d="M6.563 3.063h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M4.813 1.313h-.438v.438h.438zm-.438.438h-.437v.438h.438zm-.437.437H3.5v.438h.438zm-.438.437h-.437v.438h.438z" fill="#ffb84b"/>
	<path d="M4.375.875h-.437v.438h.438z" fill="#f0f0f0"/>
	<path d="M3.938.875h-.875v.438h.875zm-.875.438h-.438v.438h.438zM5.688 0H4.375v.438h1.313z" fill="#000"/>
	<path d="M5.688.438H4.375v.438h1.313z" fill="#f0f0f0"/>
	<path d="M6.563 2.625H3.5v.438h3.063zM4.375.437h-.437v.438h.438zm1.75 0h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.435v.438h.438zm2.188 1.75h-.875v.438h.875zm-1.313.875h-.875v.438h.875zm.438-.438h-.438v.438h.438zm-1.75 1.313h-.873v.438h.875zm.438-.438h-.436v.438h.438zm-1.75 1.313H1.313v.438h1.313zm.875-2.625H.438v.438h3.063zm-.438 2.188h-.436v.438h.438zm-1.75 0H.875v.438h.438zm.438-.438h-.436v.438h.438zm.438-.438H1.75v.438h.438zm.438-.438h-.437v.438h.438zm.438-.438h-.438v.438h.438z" fill="#000"/>
	<path d="M4.813.875h-.438v.438h.438z" fill="#ffe361"/>
`,ta=Q`
	<path d="M6.125 1.75v-.437H5.25V.438H3.5v.438h-.437v.438h-.438V.875H1.313v.438H.875v1.75H.438v1.313h.438v-.438h.438V3.5h2.188v-.875h.438v-.437h2.188v.438h.438V1.75z" fill="#b79cf8"/>
	<path d="M3.938 2.625v.438H3.5v.875h.438v.875h.875v.438h1.313v-.438h.438V2.625z" fill="#9af4dc"/>
	<path d="M1.75 4.375v1.75h.438v.438h1.313v-.438h.438v-1.75z" fill="#9af4dc"/>
	<path d="M3.5 6.125H2.188v.438h1.313zm2.625-1.313H4.812v.438h1.313zm.438-.438h-.438v.438h.438zM3.938 5.687H3.5v.438h.438z" fill="#6c9ca6"/>
	<path d="M3.938 3.063H3.5v.438h.438zm.875.438h-.438v.438h.438zm1.313-.875H3.938v.438h2.188z" fill="#f0f0f0"/>
	<path d="M3.5.438h-.437v.438h.438zm3.063.875h-.438v.438h.438zm-.438 2.188h-.438v.875h.438zm-2.187-.876H3.5v.438h.438z" fill="#000"/>
	<path d="M3.938 2.188H3.5v.438h.438z" fill="#816bee"/>
	<path d="M1.313 3.938H.875v.438h.438zm1.75 1.75h-.438v.438h.438zm-.438-.438h-.437v.438h.438z" fill="#000"/>
	<path d="M2.625 5.25h-.437v.438h.438zm3.063-.875H5.25v.438h.438zm-.438-.438h-.438v.438h.438zM2.187 6.125H1.75v.438h.438zm1.75 0H3.5v.438h.438zM.874 4.375H.438v.438h.438zm.438 1.75H.875v.438h.438zm-.438.438H.438v.438h.438zM6.563 1.75v.875h-.438v.438h.438v1.75h.438V1.75zM5.688.875V.438H5.25v.875h.875V.875zM2.625.438H1.313v.438h1.313zm3.063 2.625H4.375v.438h1.313zM3.063 4.376H1.75v.438h1.313zm.438 2.188H2.188v.438h1.313zM3.063.875h-.438v.438h.438zm-1.75 0H.875v.438h.438z" fill="#000"/>
	<path d="M2.625.875H1.313v.438h1.313zm.438.438h-.438v.438h.438zm-1.313.875h-.437v.438h.438zm-.875.875H.438v.438h.438zm.438-1.75H.875v.438h.438z" fill="#f0f0f0"/>
	<path d="M6.125 5.25H4.812v.438h1.313zm-1.75-.438V3.5h-.437v.438H3.5v.438h.438v1.75h.438v-.875h.438v-.438zm2.188 0h-.438v.438h.438zM.875 1.313H.438v1.75h.438zm-.437 1.75H0v1.313h.438zm1.313 1.75h-.438v1.313h.438zm1.75 0h-.438v.875h.438zm-3.063 0H0v1.75h.438zM5.25 0H3.5v.438h1.75z" fill="#000"/>
	<path d="M3.5.875h-.437v.438h.438zM5.25.437H3.5v.438h1.75z" fill="#f0f0f0"/>
	<path d="M6.125 2.188H3.938v.438h2.188z" fill="#000"/>
	<path d="M6.125 1.75v-.437h-.438v.438H3.938v.438h2.188v.438h.438V1.75z" fill="#816bee"/>
	<path d="M2.188 4.813H1.75v.438h.438z" fill="#f0f0f0"/>
	<path d="M3.063 2.625v.438h-1.75v.438h2.188v-.876z" fill="#816bee"/>
	<path d="M3.063 3.063v.438h-1.75v.438h2.188v-.876z" fill="#000"/>
	<path d="M1.313 3.5H.875v.438h.438zm-.438.438H.438v.438h.438z" fill="#816bee"/>
	<path d="M1.313 3.938v.438H.875v.438H.438v1.75h.438v-.438h.438V4.813h.438v-.438h1.75v-.437z" fill="#9af4dc"/>
	<path d="M1.313 4.375H.875v.438h.438zm-.438.438H.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M1.313 5.688H.875v.438h.438zm-.438.438H.438v.438h.438z" fill="#6c9ca6"/>
	<path d="M3.5 3.938H1.313v.438h2.188z" fill="#f0f0f0"/>
`,tl=Q`
	<path d="M6.125 2.188v-.875h-.438V.875h-.438V.438h-.875v.438h.438v.438h.438v1.75h-.438v.438h-.438v.438H2.625V3.5h-.437v-.437H1.75v-1.75h.438V.875h.438V.438H1.75v.438h-.437v.438H.875v.875H.438v2.625h.438v.875h.438v.438h.875v.438h2.625v-.438h.875v-.438h.438v-.875h.438V2.188z" fill="#b79cf8"/>
	<path d="M2.625 0H1.75v.438h.875zM.875 1.313H.438v.875h.438zm1.313 0H1.75v1.75h.438zm2.188 2.188H2.625v.438h1.75z" fill="#000"/>
	<path d="M4.375 3.938h-1.75v.438h1.75z" fill="#f0f0f0"/>
	<path d="M.438 2.188H0v2.625h.438zm4.375 4.375H2.188v.438h2.625z" fill="#000"/>
	<path d="M.875 4.375H.438v.438h.438zm4.813.875h-.875v.438H2.188V5.25h-.875v-.438H.875v.875h.438v.438h.875v.438h2.625v-.438h.875v-.438h.438v-.875h-.438zm.875-.875h-.438v.438h.438z" fill="#816bee"/>
	<path d="M1.75.438h-.437v.438h.438zm-.437.437H.875v.438h.438z" fill="#000"/>
	<path d="M2.625.438H1.75v.438h.875zM1.75.875h-.437v.438h.438zm-.437.438H.875v.438h.438zm-.438.875H.438v.438h.438zm.438.438H.875v.438h.438zm.875.438H1.75v.438h.438zm.438.438h-.438v.438h.438zm2.625-.438h-.438v.438h.438zM4.813.439h-.438v.438h.438zm0 3.063h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M3.063.438h-.438v.438h.438zm-.438.437h-.437v.438h.438zm0 2.188h-.437v.438h.438zm-1.75 1.75H.438v.875h.438zm.438.875H.875v.438h.438zM5.251 0h-.875v.438h.875zm.438 6.125h-.875v.438h.875zm-3.5 0h-.876v.438h.875zm4.374-4.812h-.438v.875h.438zm-1.313 0h-.438v1.75h.438zM7 2.188h-.438v2.625H7zM5.687.438h-.438v.438h.438zm.438.438h-.438v.438h.438zM4.375.438h-.437v.438h.438zm.438.438h-.438v.438h.438zm0 2.188h-.438v.438h.438zm1.75 1.75h-.438v.875h.438zm-.438.875h-.438v.438h.438z" fill="#000"/>
	<path d="M2.188.875H1.75v.438h.438z" fill="#b79cf8"/>
`,tc=Q`
	<path d="M4.813 5.25v-.875h-.438v-.437h-1.75v.438h-.437v.875H1.75v1.313h3.5V5.251z" fill="#ffe361"/>
	<path d="M6.125 1.313V.875H5.25V.438h-3.5v.438H.875v.438H.438v2.625h.438v.438h.875v-.439h3.5v.438h.875v-.438h.438V1.313z" fill="#ff2c52"/>
	<path d="M5.25 0h-3.5v.438h3.5z" fill="#000"/>
	<path d="M5.25.438h-3.5v.438h3.5zm-3.5.437H.875v.438h.875zm4.375 0H5.25v.438h.875z" fill="#fff"/>
	<path d="M5.25 6.563h-3.5v.438h3.5zM.438 1.313H0v2.625h.438zM1.751.438H.875v.438h.875z" fill="#000"/>
	<path d="M.875 3.063v-1.75H.438v2.625h.875v-.875z" fill="#fff"/>
	<path d="M6.563 1.313h-.438v2.625h.438z" fill="#be0351"/>
	<path d="M6.563 2.625h-.875V3.5h.875zM5.25.875h-.875v.875h.875z" fill="#fff"/>
	<path opacity=".5" d="M6.563 2.625h-.438V3.5h.438z" fill="#be0351"/>
	<path d="M4.375 3.063h-1.75v.438h1.75zm.875.438h-.875v.438h.875zM2.625 3.5H1.75v.438h.875z" fill="#be0351"/>
	<path d="M2.625 4.375h-.437v.875h.438z" fill="#fff"/>
	<path d="M4.813 4.375h-.438v.875h.438zm0 .875v.875H1.75v.438h3.5V5.25z" fill="#ffb84b"/>
	<path d="M2.188 5.25H1.75v.875h.438z" fill="#fff"/>
	<path d="M1.75 3.938H.875v.438h.875zm4.375 0H5.25v.438h.875z" fill="#be0351"/>
	<path d="M3.5 2.625h-.875V3.5H3.5z" fill="#fff"/>
	<path opacity=".5" d="M3.5 3.063h-.875v.438H3.5z" fill="#be0351"/>
	<path d="M4.375 3.5h-1.75v.438h1.75z" fill="#000"/>
	<path d="M4.375 3.938h-1.75v.438h1.75z" fill="#fff"/>
	<path d="M.875.875H.438v.438h.438z" fill="#000"/>
	<path d="M2.188 1.313H1.75v.438h.438z" fill="#fff"/>
	<path d="M1.75 5.25h-.437v1.313h.438zm.438-.875h.438v-.437H1.75v.438H.875v.438h.875v.438h.438zM.875 3.938H.438v.438h.438zM7 1.313h-.438v2.625H7zM6.125.438H5.25v.438h.875zm.438.438h-.438v.438h.438zm-.438 3.5H5.25v-.438h-.875v.438h.438v.875h.438v1.313h.438V5.251h-.438v-.438h.875zh.438v-.438h-.438z" fill="#000"/>
`,th=Q`
	<path d="M6.125 3.063v-.438H5.25v-.437h-.438V1.75h-.438V.875h-.436V.438h-.875v.438h-.438v.875h-.437v.438H1.75v.438H.875v.438H.438v.875h.438v.438h.875v.438h.438v.438h.438v.875h.438v.438h.875v-.438h.438v-.875h.438v-.438h.438v-.438h.875v-.44h.438v-.875z" fill="#47baff"/>
	<path d="M4.813 3.063h-.875v-.438h-.875v.438h-.875v.875h.875v.438h.875v-.438h.875z" fill="#b5e3ff"/>
	<path d="M1.313 0H.438v.438h.875zm.875.438h-.875v.438h.875zm-.438 1.75H.875v.438h.875zM.438.438H0v.875h.438z" fill="#000"/>
	<path d="M1.313.438H.438v.875h.438V.875h.438z" fill="#f0f0f0"/>
	<path d="M.438 3.063H0v.875h.438zM7.001.438h-.438v.875h.438zm-.438.875h-.438v.875h.438zm-5.688 0H.438v.875h.438zm1.75-.438h-.437v.875h.438zm2.188 0h-.438v.875h.438zM3.063.438h-.438v.438h.438z" fill="#000"/>
	<path d="M3.063.875h-.438v.438h.438zm.438.438h-.438v.438h.438zm-1.313.875H1.75v.438h.438zm-.875.437H.875v.438h.438zm-.438.438H.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M1.313 6.563v-.438h.875V5.25H1.75v-.438H.875v.875H.438v.875z" fill="#b79cf8"/>
	<path d="M.875 5.688H.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M2.188 1.75H1.75v.438h.438z" fill="#000"/>
	<path d="M2.188.875H.875v1.313h.875V1.75h.438zm3.938 1.313V.875H4.813v.875h.438v.438z" fill="#b79cf8"/>
	<path d="M2.188.875H1.75v.875h.438zm-.438.875h-.437v.438h.438zm4.375-.438h-.438v.875h.438zm.438-.438h-.438v.438h.438z" fill="#816bee"/>
	<path d="M5.688 6.563v-.438h-.875V5.25h.438v-.438h.875v.875h.438v.875z" fill="#b79cf8"/>
	<path d="M6.563 5.688h-.438v.438h.438zm-.438-.875h-.438v.438h.438z" fill="#816bee"/>
	<path d="M.875 2.625H.438v.438h.438zM7 3.063h-.438v.875H7zm-.438-.438h-.438v.438h.438zM4.374.437h-.436v.438h.438zm.875 1.313h-.438v.438h.438zM3.938 0h-.875v.438h.875z" fill="#000"/>
	<path d="M3.938.438h-.875v.438h.875zm0 2.625h-.875v.875h.875zM6.563.438h-.875v.438h.875zm-.875.438h-.875v.438h.875z" fill="#f0f0f0"/>
	<path d="M3.938 2.188h-.875v.438h.875zm0 2.188h-.875v.438h.875zM6.563.001h-.875v.438h.875zm-.875.438h-.875v.438h.875zm.438 1.75h-.875v.438h.875zM1.313 6.563H.438v.438h.875zm.875-.438h-.875v.438h.875zm-.438-1.75H.875v.438h.875zM.437 5.688H0v.875h.438zm6.563 0h-.438v.875H7zm-.438-.875h-.438v.875h.438zm-5.687 0H.438v.875h.438zm1.75.438h-.437v.875h.438zm2.188 0h-.438v.875h.438zm-1.75.875h-.438v.438h.438zm-.875-1.313H1.75v.438h.438z" fill="#000"/>
	<path d="M2.188 5.25H1.75v.875h.438zm-.438-.438h-.437v.438h.438z" fill="#816bee"/>
	<path d="M.875 3.938H.438v.438h.438zm1.313-.875H1.75v.875h.438zm.875-.438h-.875v.438h.875zm0 1.313h-.875v.438h.875zm2.188-.875h-.438v.875h.438zm-.438-.438h-.875v.438h.875zm0 1.313h-.875v.438h.875zm1.75 0h-.438v.438h.438z" fill="#000"/>
	<path d="M6.563 3.063h-.438v.875h.438zm-.438-.438h-.438v.438h.438zm0 1.313h-.438v.438h.438zm-.875 0h-.438v.438h.438zm-1.313.875h-.874v.438h.875zm.438-.438h-.437v.438h.438zm-1.313 0h-.437v.438h.438zm.875 1.75h-.874v.438h.875zm.438-.438h-.437v.438h.438zm-1.313 0h-.437v.438h.438zm-.874-1.749H1.75v.438h.438zM.875 3.5H.438v.438h.438zm.438.438H.875v.438h.438z" fill="#4282d8"/>
	<path d="M4.375 6.125h-.437v.438h.438zm.875-1.313h-.438v.438h.438zm-1.313 1.75h-.874V7h.875zm2.625 0h-.875V7h.875zm-.875-.438h-.875v.438h.875zm.438-1.75H5.25v.438h.875z" fill="#000"/>
`,tu=Q`
	<path d="M3.938.438h-.875v1.75h.875zm.875 2.625v-.438h-.438v-.437h-1.75v.438h-.437v.438H.438v.875h1.75v.438h.438v.438h.438v1.75h.875v-1.75h.438v-.438h.438v-.439h1.75v-.875z" fill="#bcef42"/>
	<path d="M1.75 0h-.437v.438h.438zm.875 2.188h-.437v.438h.438zm2.188 0h-.438v.438h.438zM5.688 0H5.25v.438h.438zm.438.438h-.438v.438h.438zm.438.438h-.438v.438h.438zm.438.438h-.438v.438h.438zM3.938 0h-.875v.438h.875z" fill="#000"/>
	<path d="M3.938.438h-.875v.438h.875z" fill="#f0f0f0"/>
	<path d="M3.938 1.313h-.875v.438h.875zm0 .438h-.875v.438h.875z" fill="#7fb134"/>
	<path d="M3.938 5.25h-.875v.438h.875z" fill="#f0f0f0"/>
	<path d="M3.938 6.125h-.875v.438h.875zm0-1.313h-.875v.438h.875z" fill="#7fb134"/>
	<path d="M3.938 2.625h-.875v.438h.875zm0 1.313h-.875v.438h.875zm.438-.875h-.438v.875h.438z" fill="#000"/>
	<path d="M5.25 3.063h-.438v.875h.438z" fill="#7fb134"/>
	<path d="M3.063 3.063h-.438v.875h.438z" fill="#000"/>
	<path d="M2.625 2.625h-.437V3.5h.438z" fill="#f0f0f0"/>
	<path d="M1.313.438H.875v.438h.438z" fill="#000"/>
	<path d="M1.313.438v.438H.875v.438H.438v.438h1.313V.438z" fill="#6be473"/>
	<path d="M1.75.438h-.437v.438h.438zm-.437.437H.875v.438h.438z" fill="#f0f0f0"/>
	<path d="M1.75 1.313H.438v.438h1.313z" fill="#008456"/>
	<path d="M5.25 5.25v1.313h.438v-.438h.438v-.438h.438v-.438zm-4.812 0v.438h.438v.438h.438v.438h.438V5.251z" fill="#6be473"/>
	<path d="M1.75 5.25H.438v.438h1.313z" fill="#f0f0f0"/>
	<path d="M1.313 5.688v.875h.438v-.875z" fill="#008456"/>
	<path d="M6.125 1.313V.875h-.438V.438h-.438v1.313h1.313v-.438z" fill="#6be473"/>
	<path d="M5.688.438H5.25v.438h.438zm0 2.625H5.25v.438h.438z" fill="#f0f0f0"/>
	<path d="M6.563 3.5H5.25v.438h1.313z" fill="#7fb134"/>
	<path d="M6.563 1.313H5.25v.438h1.313z" fill="#008456"/>
	<path d="M.875.875H.438v.438h.438zM3.063.437h-.438v1.75h.438zm1.313 0h-.438v1.75h.438zm2.625 2.625h-.438v.875h.438zm-.438-.438h-1.75v.438h1.75zm0 1.313h-1.75v.438h1.75zM.438 3.063H0v.875h.438zm1.75-.438H.438v.438h1.75z" fill="#000"/>
	<path d="M1.75 3.063H.438v.875h.438V3.5h.875z" fill="#f0f0f0"/>
	<path d="M2.188 3.938H.438v.438h1.75zM.438 1.313H0v.438h.438zm1.313 5.25h-.438v.438h.438zm.875-2.188h-.438v.438h.438z" fill="#000"/>
	<path d="M1.75 3.5h-.437v.438h.438zm.438-.438H1.75v.875h.438z" fill="#7fb134"/>
	<path d="M2.188 3.063H1.75v.875h.438z" fill="#3f581a"/>
	<path d="M4.375 4.375h-1.75v.438h1.75z" fill="#7fb134"/>
	<path d="M4.375 2.188h-1.75v.438h1.75z" fill="#f0f0f0"/>
	<path d="M4.813 4.375h-.438v.438h.438z" fill="#000"/>
	<path d="M4.813 3.938h-.438v.438h.438z" fill="#7fb134"/>
	<path d="M5.688 6.563H5.25v.438h.438zm.438-.438h-.438v.438h.438zm.438-.438h-.438v.438h.438zm.438-.438h-.438v.438h.438zM3.939 6.562h-.876V7h.875zm-2.625-.438H.875v.438h.438zm-.438-.438H.438v.438h.438zm2.188-.875h-.439v1.75h.438zm1.313 0h-.439v1.75h.438zM1.75 1.75H.438v.438h1.75V.438H1.75zm3.5 0V.438h-.438v1.75h1.75V1.75z" fill="#000"/>
	<path d="M.438 4.813v.438h1.313v1.313h.438v-1.75zm4.375 0v1.75h.438V5.25h1.313v-.438zM.438 5.25H0v.438h.438z" fill="#000"/>
	<path d="M5.688 6.125H5.25v.438h.438zm.438-.438h-.438v.438h.438zm.438-.438h-.438v.438h.438z" fill="#008456"/>
	<path d="M5.688 5.25H5.25v.438h.438z" fill="#f0f0f0"/>
	<path d="M3.938 3.063h-.875v.875h.875z" fill="#7fb134"/>
	<path d="M3.938 1.75h-.875v.438h.875zm0 3.063h-.875v.438h.875zm1.313-1.75h-.438v.875h.438z" fill="#3f581a"/>
`,td=Q`
	<path d="M4.813 4.375h.438v-.437h1.313V3.5H5.251v-.437h-.438V1.75h.875v-.437H4.375v.438H3.063v-.438h-.438V.875H1.75v.438h-.437v.438H.875v.438H.438v2.625h.438v.438h.438v.438h.438v-.875h1.75v.438h-.439v.438h.438v.438h.875v-.438h1.313v-.438h-.875z" fill="#54cfff"/>
	<path d="M3.938 4.813H3.5v.438h.438zm1.75.438H5.25v.438h.438zm.875-1.75h-.438v.438h.438zM5.25 3.063h-.438v.438h.438zM1.312 4.376H.875v.438h.438zm.438.438h-.437v.875h.438zm2.625.875H3.063v.438h1.313zm0-1.313h-.437v.438h.438z" fill="#4282D8"/>
	<path d="M3.938 0H3.5v.438h.438zm.438.438h-.438v.438h.438zm-.876 0H1.75v.438H3.5zM1.75.875h-.437v.438h.438zm1.313 0h-.438v.438h.438zm.438.438h-.438v.438h.438zm.875 0h-.438v.438h.438zM5.689.875H4.376v.438h1.313zm.438.438h-.438v.438h.438zm-4.814 0H.875v.438h.438zm-.438.437H.438v.438h.438zm-.437.438H0v2.625h.438zm.875.438H.875v1.75h.438zm.438-.438h-.438v.438h.438zm2.188-.438H1.75v.438h2.188z" fill="#000"/>
	<path d="M3.938 1.75H3.5v.875h.438zm1.75 0h-.875v.438h.875z" fill="#000"/>
	<path d="M5.25 1.75h-.438v1.313h.438zm1.313 1.313H5.25v.438h1.313zm.438.438h-.438v.438h.438zm-2.625-.875h-.438v1.75h.438zm2.188 1.313H5.251v.438h1.313zm-1.313.438h-.438v.875h.438z" fill="#000"/>
	<path d="M5.688 4.813h-.875v.438h.875zm.438.438h-.438v.438h.438zm-.438.438H4.375v.438h1.313zm-1.313.438h-1.75v.438h1.75zM3.5 4.814H1.75v.438H3.5zm-.875 1.75h-.437v.438h.438zm-.438-.438H1.75v.438h.438zm-.438-.438h-.436v.438h.438zm.438-.438H1.75v.438h.438zm.875 0h-.437v.438h.438zm-1.75 0H.875v.438h.438zm-.438-.438H.438v.438h.438zm.875-.438h-.436v.438h.438zm2.188 0H3.5v.438h.438z" fill="#000"/>
	<path d="M3.938 2.625H3.5v-.437H1.75v.438h-.437v1.75h.438v.438h1.75v-.438h.438z" fill="#9af4dc"/>
	<path d="M3.5 4.375H1.75v.438H3.5zm-1.75-.437h-.437v.438h.438zm2.188 0H3.5v.438h.438z" fill="#6c9ca6"/>
	<path d="M1.75 2.625h-.437v.438h.438zm.875.438h-.437v.438h.438zm.875-.875H1.75v.438H3.5z" fill="#f0f0f0"/>
	<path d="M3.5 5.688h-.437v.438h.438z" fill="#000"/>
	<path d="M.875 2.188H.438v.875h.438zm.875-.875h-.437v.438h.438zm.875-.438H1.75v.438h.875zm3.063.438H4.375v.438h1.313zM3.938.438H3.5v.438h-.437v.438h.438v.438h.438v-.439h.438V.875h-.439zM2.625 5.25h-.437v.438H1.75v.438h.438v.438h.438v-.438h.438v-.438h-.439z" fill="#f0f0f0"/>
`,tf=Q`
	<path d="M5.688 1.313V.875h-.875v.438h-.438V.875h-.437V.438h-.875v.438h-.438v.438h-.437V.875h-.875v.438H.875v1.75h.875v.438h.438v-.438h2.625v.438h.438v-.438h.875v-1.75z" fill="#d1cdd5"/>
	<path d="M6.125 3.938V3.5h-1.75v-.437h-1.75v.438H.875v.438H.438v1.313h.438v.438h1.75v.438h.438v.438h.875v-.438h.438V5.69h1.75v-.438h.438V3.938z" fill="#57595f"/>
	<path d="M3.938 0h-.875v.438h.875zm-.875.438h-.438v.438h.438zm1.313 0h-.438v.438h.438zm1.313 0h-.875v.438h.875zm.438.438h-.438v.438h.438zm-1.313 0h-.438v.438h.438zM2.625.875h-.437v.438h.438zM2.188.438h-.875v.438h.875zm-1.313.875H.438v1.75h.438zm.438-.438H.875v.438h.438zM.875 3.5H.438v.438h.438zm-.437.438H0v1.313h.438zm.438 1.313H.438v.438h.438zm1.75.438H.875v.438h1.75zm.438.438h-.439v.438h.438zm.875.438h-.876v.438h.875zm.438-.438h-.439v.438h.438zm1.75-.438h-1.75v.438h1.75zm.438-.438h-.438v.438h.438zm.438-1.313h-.438v1.313h.438zM6.565 3.5h-.438v.438h.438zm0-2.188h-.438v1.75h.438zM2.188 3.5H1.75v.438h.438zm.438-.438h-.438V3.5h.438zm1.75-.438H2.625v.438h1.75zm.438.438h-.438V3.5h.438zm.438.438h-.438v.438h.438zm.438-.438h-.438V3.5h.875v-.437zm-4.377.001H.875v.438h.875v-.438z" fill="#000"/>
	<path d="M.875 4.813H.438v.438h.438zm.438.438H.875v.438h.438zm1.75.438h-.438v.438h.438zm1.313 0h-.438v.438h.438zm-.438.438h-.875v.438h.875zm2.188-.875h-.438v.438h.438zm.438-1.313h-.438v1.313h.438z" fill="#35363a"/>
	<path d="M1.313 2.625H.875v.438h.438zm.875.438H1.75v.438h.438zm3.063 0h-.438v.438h.438zm-2.626-.438h-.437v.438h.438zm2.188 0h-.438v.438h.438z" fill="#847d8b"/>
	<path d="M5.25 3.063h-.438v.438h.438zm-.875-.875h-1.75v.438h1.75zm1.75-.438h-.438v1.313h.438z" fill="#847d8b"/>
	<path d="M1.75 1.75h-.437v.438h.438zm-.437-.437H.875v.438h.438zm.875-.438h-.875v.438h.875zm.875 0h-.438v.438h.438zm.875-.438h-.875v.438h.875zm.438.438h-.438v.438h.438zm1.313 0h-.875v.438h.875zm.438.438h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M.875 3.938H.438v.438h.438zm.438-.438H.875v.438h.438zm1.313 0h-.438v.438h.438zm1.75-.438H2.625V3.5h1.75zm.875.875h-.438v.438h.438zm.875-.438h-.875v.438h.875z" fill="#d8d8d8"/>
`,tp=Q`
	<path d="M6.125 1.75v-.437h-.438V.875h-.438V.438H2.625v.438H1.75v.438h-.437v.438H.875v.875H.438v2.188h.438v.438h.438v.438h.438v.438h.438v.438h2.188v-.438h.875v-.438h.438v-.438h.438v-.875h.438V1.75z" fill="#bcef42"/>
	<path d="M6.563.438h-.875v.438h.875z" fill="#f0f0f0"/>
	<path d="M1.313 5.688H.438v.438h.875z" fill="#bcef42"/>
	<path d="M1.75 6.125H.438v.438h1.313z" fill="#7fb134"/>
	<path d="M6.563 3.5h-.438v.875h.438z" fill="#816bee"/>
	<path d="M5.25.438H2.625v.438H5.25z" fill="#f0f0f0"/>
	<path d="M5.25.875H2.625v.438H5.25z" fill="#b79cf8"/>
	<path d="M4.375 6.125H2.188v.438h2.188z" fill="#816bee"/>
	<path d="M6.563.875h-.438v.438h.438z" fill="#bcef42"/>
	<path d="M2.625 2.188h-.437v.438h.438zM1.313 1.75H.875v.438h.438zm.438-.438h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M2.625 1.313h-.437v.438h.438zm3.063 0H5.25v.438h.438z" fill="#b79cf8"/>
	<path d="M2.188.875H1.75v.438h.438zm.875 1.75h-.438v.438h.438zM.875 5.25H.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M6.125 4.813h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438z" fill="#816bee"/>
	<path d="M6.563.438v.875h-.438V.875h-.438v.438h.438v.438h.438v2.625h.438V.438zm-5.25.875H.875v.438h.438zm.438-.438h.875V.438H1.75zh-.438v.438h.438zm4.813 3.5h-.438v.875h.438zM.875 1.75H.438v.875h.438zM5.25 6.125h-.875v.438h.875zm.875-.875h-.438v.438h.438zm-4.812 0H.875v.438h.438zm.438.438h-.438v.438h.438zm-.875-.875H.438v.438h.438zm4.813.875h-.438v.438h.438zM.438 2.625H0v3.938h.438z" fill="#000"/>
	<path d="M5.25.875h.438V.438h.875V0H2.625v.438H5.25zM2.188 6.563v-.438H1.75v.438H.438v.438h3.938v-.438z" fill="#000"/>
	<path d="M.875 2.625H.438V3.5h.438z" fill="#f0f0f0"/>
	<path d="M4.375 2.625H3.5v.438h.875zm-.438 1.75h-.874v.438h.875zm.875-1.313h-.438v.875h.438zm-3.5 1.75h.875v-.438H1.75V2.188h-.437zm3.5-3.063H3.063v.438h1.75zm-.438 3.5H2.625v.438h1.75zm2.188-3.063h-.438v1.313h.438zM.875 3.5H.438v1.313h.438zm1.313-1.75H1.75v.438h.438zm1.313 1.313h-.438v.438h.438zm-.438.875h-.438v.438h.438zm-.438.875h-.437v.438h.438zm1.75-.875h-.437v.438h.438zm.438.875h-.438v.438h.438zm.438-.438h-.438v.438h.438zm-2.188-1.75v-.437h-.438v.438h-.437v1.313h.438V2.625zm3.063-.875h-.438v.438h.438zm-.875.438h-.438v.438h.438zm.438.438h-.438v1.75h.438zM1.313 4.813H.875v.438h.438zm.438.438h-.438v.438h.438zm.438.438H1.75v.438h.438z" fill="#b79cf8"/>
`,tm=Q`
	<path d="M6.125 1.75v-.437h-.438V.875h-.438V.438H1.75v.438h-.437v.438H.875v.438H.438v2.625h.438v.438h.438v.438h.438v.875h.438v.438h2.625v-.438h.438v-.875h.438v-.438h.438v-.438h.438V1.75z" fill="#d1cdd5"/>
	<path d="M1.75.438h-.437v.438h.438zm-.437.437H.875v.438h.438zm-.438.438H.438v.438h.438zm.875 3.938h-.437v.875h.438zm-.438-.438H.875v.438h.438zm.875 1.313H1.75v.438h.438zM.874 4.376H.438v.438h.438z" fill="#000"/>
	<path d="M1.75 4.813h-.437v.438h.438zm.438.875H1.75v.438h.438zm-.875-1.313H.875v.438h.438zm1.75-1.313H1.75v1.313h1.313z" fill="#847d8b"/>
	<path d="M3.063 3.5h-.875v.875h.875z" fill="#57595f"/>
	<path d="M5.25 3.063H3.938v1.313h1.313z" fill="#847d8b"/>
	<path d="M5.25 3.5h-.875v.875h.875z" fill="#57595f"/>
	<path d="M5.25 5.254h.438v-.438H5.25zm-.438.875h.438v-.438h-.438zm.875-1.313h.438v-.438h-.438z" fill="#847d8b"/>
	<path d="M.438 1.75H0v2.625h.438z" fill="#000"/>
	<path d="M.875 1.75H.438v2.625h.438z" fill="#fff"/>
	<path d="M5.25.879h.438V.441H5.25zm.438.438h.438V.879h-.438zm.438.438h.438v-.438h-.438zM5.251 6.13h.438v-.875h-.438zm.438-.875h.438v-.438h-.438zm-.875 1.313h.438V6.13h-.438zm1.313-1.75h.438V4.38h-.438zm.438-.438h.438V1.755h-.438z" fill="#000"/>
	<path d="M6.125 4.379h.438V1.754h-.438z" fill="#847d8b"/>
	<path d="M1.75 0v.438h3.5V0z" fill="#000"/>
	<path d="M1.75.875h-.437v.438h.438zm-.437.438H.875v.438h.438zm.438.438h-.438v.438h.438zm3.5-.433h.438V.88h-.438zm.438.438h.438v-.438h-.438zM1.75.438v.438h3.5V.438z" fill="#fff"/>
	<path d="M2.188 6.563v.438h2.625v-.438z" fill="#000"/>
	<path d="M2.188 6.125v.438h2.625v-.438z" fill="#847d8b"/>
	<path d="M3.063 5.688h-.438v.875h.438zm1.313 0h-.438v.875h.438z" fill="#57595f"/>
`,tg=Q`
	<path d="M3.063 0H1.75v.438h1.313zm1.75.438h-1.75v.438h1.75zm-.875 2.187H3.5v1.75h.438zm-3.5-.437H0v2.625h.438zM6.563.875h-1.75v.438h1.75z" fill="#000"/>
	<path d="M3.063.438H1.75v.438h1.313zm1.75.438h-1.75v.438h1.75zm1.75.438h-1.75v.438h1.75z" fill="#f0f0f0"/>
	<path d="M3.063 6.563H1.75v.438h1.313z" fill="#000"/>
	<path d="M2.625 6.125v-.438h-.437v-.875H1.75V2.188h.438v-.875h.438V.875H1.75v.438H.875v1.75H.438v1.75h.438v.875h.438v.438h.438v.438h1.313v-.438z" fill="#ffe361"/>
	<path d="M3.063 6.125H1.75v.438h1.313z" fill="#ffb84b"/>
	<path d="M4.813 6.125h-1.75v.438h1.75z" fill="#000"/>
	<path d="M4.375 5.688V5.25h-.437v-.875H3.5v-1.75h.438V1.75h.438v-.437H3.063v.438h-.438v1.313h-.437v1.75h.438v.875h.438v.438h1.75v-.438z" fill="#ffe361"/>
	<path d="M6.563 5.688h-1.75v.438h1.75zM1.75.438h-.437v.438h.438zm-.437.437H.875v.438h.438zm-.438.438H.438v.875h.438zm6.125 0h-.438v.438H7zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.875h.438zm.875 3.063h-.438v.438h.438zm-.438-.438h-.438v.438h.438zm-.438-.875h-.438v.875h.438zm-.438-.875h-.438v.875h.438zM1.747 6.127h-.434v.438h.438zm-.438-.438H.875v.438h.438zm-.438-.875H.438v.875h.438zm1.313-2.625H1.75v2.625h.438zM3.059.876h-.434v.438h.438zm-.434.437h-.437v.875h.438z" fill="#000"/>
	<path d="M.875 2.188H.438v.875h.438zm1.75 0h-.437v.875h.438z" fill="#f0f0f0"/>
	<path d="M2.188 1.313H1.75v.875h.438z" fill="#ffb84b"/>
	<path d="M4.813 1.313h-.438v.438h.438z" fill="#000"/>
	<path d="M1.75.875h-.437v.438h.438z" fill="#f0f0f0"/>
	<path d="M2.625.875h-.437v.438h.438zm1.313.875H3.5v.875h.438zm.438-.438h-.438v.438h.438zm-2.188 3.5H1.75v.438h.438zm-.438.875h-.437v.438h.438zm-.438-.875H.875v.875h.438zm2.188.875v-.438h-.437v-.438h-.438v.875h.438v.438h1.75v-.438zm.438-1.313H3.5v.438h.438z" fill="#ffb84b"/>
	<path d="M4.375 5.688V5.25h-.437v-.875H3.5v-1.75h.438V1.75h.438v-.437H3.063v.438h-.438v1.313h-.437v1.75h.438v.875h.438v.438h1.75v-.438z" fill="url(#a)"/>
	<path d="M6.125 5.25v-.438h-.438v-.874h-.438v-.875h.438v-.875h.438V1.75H4.812v.438h-.438v.438h-.436v1.75h.438v.875h.438v.438h1.75v-.438z" fill="#ff2c52"/>
	<path d="M5.688 2.188H5.25v.875h.438zm.438-.438h-.438v.438h.438zm-.438 2.188H5.25v.438h.438zM5.25 5.251v-.438h-.875v.438h.438v.438h1.75v-.438z" fill="#be0351"/>
	<path d="M1.313 1.313H.875v.438h.438zm0 1.75H.875v.438h.438zm1.75-1.75h-.438v.438h.438zm1.75.438h-.438v.438h.438zm-.438.875h-.437v.438h.438z" fill="#f0f0f0"/>
	<path d="M4.375 1.75h-.437v.875h.438zM3.062 5.688h-.437v.438h.438zm-.438-.875h-.436v.875h.438zm2.188.438h-.438v.438h.438zm-.438-.875h-.436v.875h.438z" fill="#000"/>
	<defs>
		<radialGradient id="a" cx=".75" cy=".5" r="1" fx=".75" fy=".5">
		<stop stop-color="#ff2c52" offset="30%"/>
		<stop stop-color="#ffe361" offset="70%"/>
		</radialGradient>
	</defs>
`,tv=Q`
	<path d="M4.813.438v.438h-.438v.438h-.437v.438H3.5v.438h-.437v.875h-.438v.438H3.5v.875h.438v-.44h.875V3.5h.438v-.437h.438v-.438h.438v-.437h.438V.438z" fill="#d1cdd5"/>
	<path d="M1.313 3.938h.438v.438h.875v.875h.438v.438h.875v.438h.875v-.875h-.876v-.438H3.5v-.438h-.437v-.438h-.438V3.5h-.437v-.437H1.75v-.875H.875v.875h.438z" fill="#ffe361"/>
	<path d="M2.188 4.813h-.875v.875h.875zm-.875.875H.438v.875h.875z" fill="#ffe361"/>
	<path d="M4.813.438h-.438v.438h.438zm-.438.438h-.437v.438h.438zm-.437.437H3.5v.438h.438zM3.5 1.75h-.437v.438h.438zm-.437.438h-.438v.875h.438zm-.875 0H1.75v.875h.438zm-1.313 0H.438v.875h.438zm.438.875H.875v.875h.438zm3.5.875h-.875v.438h.875zm0 .875h-.875v.438h.875zm.438.438h-.438v.875h.438z" fill="#000"/>
	<path d="M6.563.438h-.438v1.75h.438z" fill="#847d8b"/>
	<path d="M.438 5.688H0v.875h.438zm4.375.438h-.875v.438h.875zm-.875-.438h-.875v.438h.875z" fill="#000"/>
	<path d="M2.188 5.25h-.875v.438h.875zm-.875.875H.438v.438h.875z" fill="#ffb84b"/>
	<path d="M1.313 6.125v.438h.438v-.438h.438v-.438h-.876zm1.313-.875v-.875H1.75v-.437h-.437v.875h.875v.875h.875V5.25zm-1.313 0v-.438H.875v.438H.438v.438h.875zm0 1.313H.438v.438h.875zM1.75 1.75H.875v.438h.875zm1.313 2.188v.438h.438V3.5h-.876v.438z" fill="#000"/>
	<path d="M5.688 1.313H5.25v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.436v.438h.438zm-.436.436H3.5v.438h.438z" fill="#847d8b"/>
	<path d="M3.063 3.063h-.438v.438h.438z" fill="#f0f0f0"/>
	<path d="M1.75 3.5h-.437v.438h.438zm-.437-.875H.875v.438h.438zm.875 1.313H1.75v.438h.438zm.875.875h-.438v.438h.438zm.438.438h-.438v.438h.438zm.875.438h-.438v.438h.438z" fill="#ffb84b"/>
	<path d="M3.938 4.375H3.5v.438h.438zM2.625 3.063h-.437v.438h.438zm3.938-.875h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438-3.5V.44h1.75v1.75h.438V0z" fill="#000"/>
	<path d="M4.813 5.25h-.438v.438h.438zm-.875-.438H3.5v.438h.438zM3.5 4.374h-.437v.438h.438zm-.437-.436h-.438v.438h.438zM2.625 3.5h-.437v.438h.438zm-.437-.437H1.75v.438h.438zM3.5 2.188h-.437v.438h1.313v-.438h-.438V1.75H3.5zM4.375.875v.438h-.437v.438h1.313v-.438h-.438V.875zm1.75-.438H4.812v.438h1.313z" fill="#f0f0f0"/>
	<path d="M6.125 2.188h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.438.438h-.438v.438h.438zm-.873.436H3.5v.438h.438z" fill="#847d8b"/>
	<path d="M1.75 2.188h-.437v.438h.438zm0 2.625h-.437v.438h.438zm-.875.875H.438v.438h.438z" fill="#f0f0f0"/>
`,tb=Q`
	<path d="M5.688 2.625v-.437H5.25V1.75h-.438v-.437h-.438V.875h-.436V.438h-.875v.438h-.438v.438h-.437v.438H1.75v.438h-.437v.438H.875v.875H.438v2.188h.438v.438h.875v.438h3.5v-.438h.875v-.438h.438V3.5h-.438v-.875z" fill="#0abbff"/>
	<path d="M3.063 0v.438h.875V0zm-.438.438v.438h.438V.438zm1.313 0v.438h.438V.438zm.438.438v.438h.438V.875zm.438.438v.438h.438v-.439zm.438.438v.438h.438v-.44zm.438.438v.438h.438v-.44zm.438.438v.875h.438v-.878zm-5.69-.003V3.5h.438v-.875zM0 3.5v2.188h.438V3.5zm6.563 0v2.188h.438V3.5zM2.188.875v.438h.438V.875zm-.438.438v.438h.438v-.438zm-.437.437v.438h.438V1.75zm-.438.438v.438h.438v-.438zm-.438 3.5v.438h.438v-.438zm5.688 0v.438h.438v-.438zm-4.375.875v.438h3.5v-.438z" fill="#000"/>
	<path d="M1.75 6.125v.438h3.5v-.438z" fill="#4282d8"/>
	<path d="M.875 6.125v.438h.875v-.438zm5.25.438v-.438H5.25v.438z" fill="#000"/>
	<path d="M3.063.438v.438h.875V.438z" fill="#fff"/>
	<path opacity=".5" d="M4.813 3.5v-.437h-.438v-.438h-.437v-.437h-.875v.438h-.438v.438h-.437v.438H1.75v1.313h.438v.438h2.625v-.438h.438V3.5z" fill="#fff"/>
	<path d="M2.625.875v.438h.438V.875zm-.437.438v.438h.438v-.438zm.438.438v.438h.438V1.75zM1.75 1.75v.438h.438V1.75zm-.437.438v.438h.438v-.438zm-.438.437V3.5h.438v-.875zM.438 3.5v.875h.438V3.5z" fill="#fff"/>
	<path d="M5.25 2.188v.438h.438v-.438zm.438.438v.875h.438v-.876zm.438.875v1.75h-.438v.438H5.25v.438h.875v-.438h.438V3.5zM.875 6.125h.875v-.438H.875z" fill="#4282d8"/>
`,ty=globalThis.$discordMessage??{},tx={blue:"https://cdn.discordapp.com/embed/avatars/0.png",gray:"https://cdn.discordapp.com/embed/avatars/1.png",green:"https://cdn.discordapp.com/embed/avatars/2.png",orange:"https://cdn.discordapp.com/embed/avatars/3.png",red:"https://cdn.discordapp.com/embed/avatars/4.png",pink:"https://cdn.discordapp.com/embed/avatars/5.png"},tw=ty.avatars??{},tk=Object.assign(tx,tw,{default:tx[tw.default]??tw.default??tx.blue}),t_=ty.profiles??{},tz="light"===ty.defaultTheme?"light":"dark",tM="compact"===ty.defaultMode?"compact":"cozy",tS="none"===ty.defaultBackground?"none":"discord",tC=new Map([["heart",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${e6}
	</svg>`}()],["crystal",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${e9}
	</svg>`}()],["diamond",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${te}
	</svg>`}()],["explosion",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tt}
	</svg>`}()],["flame",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tn}
	</svg>`}()],["flower",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${ti}
	</svg>`}()],["key",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tr}
	</svg>`}()],["leaf",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${to}
	</svg>`}()],["lightning",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${ts}
	</svg>`}()],["magic",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${ta}
	</svg>`}()],["moon",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tl}
	</svg>`}()],["mushroom",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tc}
	</svg>`}()],["mythical",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${th}
	</svg>`}()],["ornament",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tu}
	</svg>`}()],["plasma",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${td}
	</svg>`}()],["rock",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tf}
	</svg>`}()],["shell",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tp}
	</svg>`}()],["skull",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tm}
	</svg>`}()],["sun",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tg}
	</svg>`}()],["sword",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tv}
	</svg>`}()],["water",function(e={}){return Y`<svg
		${e7(e)}
		aria-hidden="true"
		role="img"
		width="14"
		height="14"
		viewBox="0 0 7 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tb}
	</svg>`}()]]),tT=Q`
	<path
		fill="currentColor"
		d="M18.91 12.98a5.45 5.45 0 0 1 2.18 6.2c-.1.33-.09.68.1.96l.83 1.32a1 1 0 0 1-.84 1.54h-5.5A5.6 5.6 0 0 1 10 17.5a5.6 5.6 0 0 1 5.68-5.5c1.2 0 2.32.36 3.23.98Z"
	/>
	<path
		fill="currentColor"
		d="M19.24 10.86c.32.16.72-.02.74-.38L20 10c0-4.42-4.03-8-9-8s-9 3.58-9 8c0 1.5.47 2.91 1.28 4.11.14.21.12.49-.06.67l-1.51 1.51A1 1 0 0 0 2.4 18h5.1a.5.5 0 0 0 .49-.5c0-4.2 3.5-7.5 7.68-7.5 1.28 0 2.5.3 3.56.86Z"
	/>
`;function tE(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-hidden="false"
		width="24"
		height="24"
		viewBox="0 0 20 20"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tT}
	</svg>`}let tA=Q`
	<path
		fill="currentColor"
		fill-rule="evenodd"
		clip-rule="evenodd"
		d="M10.99 3.16A1 1 0 1 0 9 2.84L8.15 8H4a1 1 0 0 0 0 2h3.82l-.67 4H3a1 1 0 1 0 0 2h3.82l-.8 4.84a1 1 0 0 0 1.97.32L8.85 16h4.97l-.8 4.84a1 1 0 0 0 1.97.32l.86-5.16H20a1 1 0 1 0 0-2h-3.82l.67-4H21a1 1 0 1 0 0-2h-3.82l.8-4.84a1 1 0 1 0-1.97-.32L15.15 8h-4.97l.8-4.84ZM14.15 14l.67-4H9.85l-.67 4h4.97Z"
	/>
`;function tO(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-hidden="false"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tA}
	</svg>`}let tj=Q`
	<path
		fill="currentColor"
		d="M12 2.81a1 1 0 0 1 0-1.41l.36-.36a1 1 0 0 1 1.41 0l9.2 9.2a1 1 0 0 1 0 1.4l-.7.7a1 1 0 0 1-1.3.13l-9.54-6.72a1 1 0 0 1-.08-1.58l1-1L12 2.8ZM12 21.2a1 1 0 0 1 0 1.41l-.35.35a1 1 0 0 1-1.41 0l-9.2-9.19a1 1 0 0 1 0-1.41l.7-.7a1 1 0 0 1 1.3-.12l9.54 6.72a1 1 0 0 1 .07 1.58l-1 1 .35.36ZM15.66 16.8a1 1 0 0 1-1.38.28l-8.49-5.66A1 1 0 1 1 6.9 9.76l8.49 5.65a1 1 0 0 1 .27 1.39ZM17.1 14.25a1 1 0 1 0 1.11-1.66L9.73 6.93a1 1 0 0 0-1.11 1.66l8.49 5.66Z"
	/>
`;function tP(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-hidden="false"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tj}
	</svg>`}let tI=Q`
	<path
		fill="currentColor"
		fill-rule="evenodd"
		clip-rule="evenodd"
		d="M6 9h1V6a5 5 0 0 1 10 0v3h1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Zm9-3v3H9V6a3 3 0 1 1 6 0Zm-1 8a2 2 0 0 1-1 1.73V18a1 1 0 1 1-2 0v-2.27A2 2 0 1 1 14 14Z"
	/>
`;function t$(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-hidden="false"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tI}
	</svg>`}let tN=Q`
	<path
		fill="currentColor"
		d="M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM15.1 20.75c-.58.14-1.1-.33-1.1-.92v-.03c0-.5.37-.92.85-1.05a7 7 0 0 0 0-13.5A1.11 1.11 0 0 1 14 4.2v-.03c0-.6.52-1.06 1.1-.92a9 9 0 0 1 0 17.5Z"
	/>
	<path
		fill="currentColor"
		d="M15.16 16.51c-.57.28-1.16-.2-1.16-.83v-.14c0-.43.28-.8.63-1.02a3 3 0 0 0 0-5.04c-.35-.23-.63-.6-.63-1.02v-.14c0-.63.59-1.1 1.16-.83a5 5 0 0 1 0 9.02Z"
	/>
`;function tL(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-hidden="false"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${tN}
	</svg>`}var tD=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},tH=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let tR="light-theme",tB="compact-mode",tV="no-background",tF=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-messages")],l=[],h=em,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[eI({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],i=[eI({context:tV}),ex({type:Boolean,reflect:!0,attribute:"no-background"})],r=[eI({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],o=[ex({reflect:!0,attribute:"channel-type"})],s=[ex({reflect:!0,attribute:"channel-name"})],tD(this,null,n,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},u,d),tD(this,null,i,{kind:"accessor",name:"noBackground",static:!1,private:!1,access:{has:e=>"noBackground"in e,get:e=>e.noBackground,set:(e,t)=>{e.noBackground=t}},metadata:c},f,p),tD(this,null,r,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},m,g),tD(this,null,o,{kind:"accessor",name:"channelType",static:!1,private:!1,access:{has:e=>"channelType"in e,get:e=>e.channelType,set:(e,t)=>{e.channelType=t}},metadata:c},v,b),tD(this,null,s,{kind:"accessor",name:"channelName",static:!1,private:!1,access:{has:e=>"channelName"in e,get:e=>e.channelName,set:(e,t)=>{e.channelName=t}},metadata:c},y,x),tD(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #fff;
			background-color: #36393e;
			display: block;
			font-size: 16px;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
			line-height: 170%;
			border: 1px solid rgba(255, 255, 255, 0.05);
		}

		:host([light-theme]) {
			color: #747f8d;
			background-color: #fff;
			border-color: #dedede;
		}

		:host([no-background]) {
			background-color: unset;
		}

		::slotted(*) {
			padding-top: 0.125rem;
			padding-bottom: 0.125rem;
		}

		::slotted(*:first-child) {
			margin-top: 0.5rem;
		}

		::slotted(*:not(:first-child)) {
			margin-top: 1.0625rem;
		}

		:host([compact-mode]) ::slotted(*:not(:first-child)) {
			margin-top: unset;
		}

		::slotted(*:last-child) {
			margin-bottom: 0.5rem;
			border-bottom-width: 0;
		}

		:host .discord-channel-header {
			display: flex;
			align-items: center;
			padding: 0.5rem 1rem;
			box-shadow:
				0 2px 0 0 rgba(0, 0, 0, 0.05),
				0 1.5px 0 0 rgba(0, 0, 0, 0.05),
				0 1px 0 0 rgba(0, 0, 0, 0.16);
		}

		:host .discord-channel-icon {
			height: 24px;
			width: auto;
			margin: 0 8px;
			position: relative;
			flex: 0 0 auto;
			color: #80848e;
		}

		:host([light-theme]) .discord-channel-icon {
			color: #6d6f78;
		}

		:host .discord-channel-name {
			margin: 0 8px 0 0;
			flex: 0 0 auto;
			min-width: auto;
		}
	`;#l=tH(this,u,!1);get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#c=(tH(this,d),tH(this,f,!1));get noBackground(){return this.#c}set noBackground(e){this.#c=e}#h=(tH(this,p),tH(this,m,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}#u=(tH(this,g),tH(this,v,void 0));get channelType(){return this.#u}set channelType(e){this.#u=e}#d=(tH(this,b),tH(this,y,void 0));get channelName(){return this.#d}set channelName(e){this.#d=e}connectedCallback(){super.connectedCallback(),(this.lightTheme||"light"===tz&&this.lightTheme)&&(this.lightTheme=!0),(this.compactMode||"compact"===tM&&this.compactMode)&&(this.compactMode=!0),(this.noBackground||"none"===tS&&this.noBackground)&&(this.noBackground=!0)}render(){let e;switch(this.channelType){case"text":e=Y`${tO()}`;break;case"voice":e=Y`${tL()}`;break;case"locked":e=Y`${t$()}`;break;case"thread":e=Y`${tP()}`;break;case"forum":e=Y`${tE()}`}return Y`
			${eK(this.channelType&&this.channelName,()=>Y`<div class="discord-channel-header">
						<div class="discord-channel-icon">${e}</div>
						<div class="discord-channel-name">${this.channelName}</div>
					</div>`)}
			<slot></slot>
		`}constructor(){super(...arguments),tH(this,x)}static{tH(t,l)}},t})();var tU=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},tW=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let tq=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-link")],l=[],h=em,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],i=[ex()],r=[ex()],o=[ex()],s=[ex()],tU(this,null,n,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},u,d),tU(this,null,i,{kind:"accessor",name:"href",static:!1,private:!1,access:{has:e=>"href"in e,get:e=>e.href,set:(e,t)=>{e.href=t}},metadata:c},f,p),tU(this,null,r,{kind:"accessor",name:"rel",static:!1,private:!1,access:{has:e=>"rel"in e,get:e=>e.rel,set:(e,t)=>{e.rel=t}},metadata:c},m,g),tU(this,null,o,{kind:"accessor",name:"target",static:!1,private:!1,access:{has:e=>"target"in e,get:e=>e.target,set:(e,t)=>{e.target=t}},metadata:c},v,b),tU(this,null,s,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},y,x),tU(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		a {
			color: #00aff4;
			text-decoration: none;
		}

		a:hover {
			text-decoration: underline;
		}

		.discord-link-light-theme a {
			color: #00b0f4;
		}
	`;#l=tW(this,u,!1);get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#f=(tW(this,d),tW(this,f,void 0));get href(){return this.#f}set href(e){this.#f=e}#p=(tW(this,p),tW(this,m,void 0));get rel(){return this.#p}set rel(e){this.#p=e}#m=(tW(this,g),tW(this,v,void 0));get target(){return this.#m}set target(e){this.#m=e}#g=(tW(this,b),tW(this,y,void 0));get type(){return this.#g}set type(e){this.#g=e}render(){return Y`<a
			href=${eH(this.href)}
			rel=${eH(this.rel)}
			target=${eH(this.target)}
			type=${eH(this.type)}
			class=${eD({"discord-link-light-theme":this.lightTheme})}
			><slot></slot
		></a>`}constructor(){super(...arguments),tW(this,x)}static{tW(t,l)}},t})(),tJ=Q`
	<path
		fill="currentColor"
		d="M12 2a1 1 0 0 1 1 1v10.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V3a1 1 0 0 1 1-1ZM3 20a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2H3Z"
	/>
`;function tZ(e={}){return Y`<svg
		${e7(e)}
		class="discord-icon-download"
		aria-hidden="true"
		role="img"
		xmlns="http://www.w3.org/2000/svg"
		width="20"
		height="20"
		fill="none"
		viewBox="0 0 24 24"
	>
		${tJ}
	</svg>`}let tY=Q`
	<path fill="currentColor" d="M6 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H6ZM15 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3Z"></path>
`;function tQ(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="16" height="16" fill="none" viewBox="0 0 24 24">${tY}</svg>`}let tX=Q`
	<path fill="currentColor" d="M9.25 3.35C7.87 2.45 6 3.38 6 4.96v14.08c0 1.58 1.87 2.5 3.25 1.61l10.85-7.04a1.9 1.9 0 0 0 0-3.22L9.25 3.35Z"></path>
`;function tG(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="16" height="16" fill="none" viewBox="0 0 24 24">${tX}</svg>`}let tK=Q`
	<path fill="currentColor" d="M12,5 L12,1 L7,6 L12,11 L12,7 C15.31,7 18,9.69 18,13 C18,16.31 15.31,19 12,19 C8.69,19 6,16.31 6,13 L4,13 C4,17.42 7.58,21 12,21 C16.42,21 20,17.42 20,13 C20,8.58 16.42,5 12,5 L12,5 Z"></path>
`;function t0(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="16" height="16" fill="none" viewBox="0 0 24 24">${tK}</svg>`}let t1=Q`
	<path fill="currentColor" d="M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM15.1 20.75c-.58.14-1.1-.33-1.1-.92v-.03c0-.5.37-.92.85-1.05a7 7 0 0 0 0-13.5A1.11 1.11 0 0 1 14 4.2v-.03c0-.6.52-1.06 1.1-.92a9 9 0 0 1 0 17.5Z"></path>
	<path fill="currentColor" d="M15.16 16.51c-.57.28-1.16-.2-1.16-.83v-.14c0-.43.28-.8.63-1.02a3 3 0 0 0 0-5.04c-.35-.23-.63-.6-.63-1.02v-.14c0-.63.59-1.1 1.16-.83a5 5 0 0 1 0 9.02Z"></path>
`;function t3(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="24" height="24" fill="none" viewBox="0 0 24 24">${t1}</svg>`}let t8=Q`
	<path fill="currentColor" d="M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM15.18 15.36c-.55.35-1.18-.12-1.18-.78v-.27c0-.36.2-.67.45-.93a2 2 0 0 0 0-2.76c-.24-.26-.45-.57-.45-.93v-.27c0-.66.63-1.13 1.18-.78a4 4 0 0 1 0 6.72Z"></path>
`;function t4(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="24" height="24" fill="none" viewBox="0 0 24 24">${t8}</svg>`}let t5=Q`
	<path fill="currentColor" d="M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM22.7 8.3a1 1 0 0 0-1.4 0L19 10.58l-2.3-2.3a1 1 0 1 0-1.4 1.42L17.58 12l-2.3 2.3a1 1 0 0 0 1.42 1.4L19 13.42l2.3 2.3a1 1 0 0 0 1.4-1.42L20.42 12l2.3-2.3a1 1 0 0 0 0-1.4Z"></path>
`;function t2(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="24" height="24" fill="none" viewBox="0 0 24 24">${t5}</svg>`}var t7=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},t6=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let t9=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-audio-attachment")],l=[],h=e8,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex({type:Number})],o=[ex({attribute:"bytes-unit"})],s=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],t7(this,null,n,{kind:"accessor",name:"href",static:!1,private:!1,access:{has:e=>"href"in e,get:e=>e.href,set:(e,t)=>{e.href=t}},metadata:c},u,d),t7(this,null,i,{kind:"accessor",name:"name",static:!1,private:!1,access:{has:e=>"name"in e,get:e=>e.name,set:(e,t)=>{e.name=t}},metadata:c},f,p),t7(this,null,r,{kind:"accessor",name:"bytes",static:!1,private:!1,access:{has:e=>"bytes"in e,get:e=>e.bytes,set:(e,t)=>{e.bytes=t}},metadata:c},m,g),t7(this,null,o,{kind:"accessor",name:"bytesUnit",static:!1,private:!1,access:{has:e=>"bytesUnit"in e,get:e=>e.bytesUnit,set:(e,t)=>{e.bytesUnit=t}},metadata:c},v,b),t7(this,null,s,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},y,x),t7(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=[e5,e4,e0,c`
			:host {
				display: grid;
				height: -moz-fit-content;
				height: fit-content;
				grid-auto-flow: row;
				grid-row-gap: 0.25rem;
				grid-template-columns: repeat(auto-fill, minmax(100%, 1fr));
				text-indent: 0;
				min-height: 0;
				min-width: 0;
				padding-top: 0.125rem;
				padding-bottom: 0.125rem;
				position: relative;

				--seek-before-width: 0%;
				--buffered-width: 0%;
				--volume-slider-opacity: 0;
			}

			.discord-audio-attachment-non-visual-media-item {
				width: -moz-fit-content;
				width: fit-content;
				max-width: 100%;
			}

			.discord-media-attachment-mosaic-item-media {
				width: 100%;
			}

			.discord-audio-attachment-wrapper-audio {
				background-color: #282828;
				border-color: #202020;
				border-radius: 8px;
				border-style: solid;
				border-width: 1px;
				box-sizing: border-box;
				color: hsl(0 calc(1 * 0%) 100% / 1);
				display: flex;
				flex-direction: column;
				flex: auto;
				height: auto;
				justify-content: space-between;
				max-width: 100%;
				overflow: visible;
				padding: 16px;
				position: relative;
				user-select: none;
				width: 432px;
			}

			.discord-audio-attachment-light-theme.discord-audio-attachment-wrapper-audio {
				border-color: #f3f3f3;
				background-color: #f9f9f9;
			}

			.discord-audio-attachment-audio-metadata {
				display: flex;
			}

			.discord-audio-attachment-audio-metadata::before {
				width: 24px;
				height: 40px;
				content: '';
				background-image: url('data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiBoZWlnaHQ9Ijk2IiB2aWV3Qm94PSIwIDAgNzIgOTYiIHdpZHRoPSI3MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJtNzIgMjkuM3Y2MC4zYzAgMi4yNCAwIDMuMzYtLjQ0IDQuMjItLjM4Ljc0LTEgMS4zNi0xLjc0IDEuNzQtLjg2LjQ0LTEuOTguNDQtNC4yMi40NGgtNTkuMmMtMi4yNCAwLTMuMzYgMC00LjIyLS40NC0uNzQtLjM4LTEuMzYtMS0xLjc0LTEuNzQtLjQ0LS44Ni0uNDQtMS45OC0uNDQtNC4yMnYtODMuMmMwLTIuMjQgMC0zLjM2LjQ0LTQuMjIuMzgtLjc0IDEtMS4zNiAxLjc0LTEuNzQuODYtLjQ0IDEuOTgtLjQ0IDQuMjItLjQ0aDM2LjNjMS45NiAwIDIuOTQgMCAzLjg2LjIyLjUuMTIuOTguMjggMS40NC41djE2Ljg4YzAgMi4yNCAwIDMuMzYuNDQgNC4yMi4zOC43NCAxIDEuMzYgMS43NCAxLjc0Ljg2LjQ0IDEuOTguNDQgNC4yMi40NGgxNi44OGMuMjIuNDYuMzguOTQuNSAxLjQ0LjIyLjkyLjIyIDEuOS4yMiAzLjg2eiIgZmlsbD0iI2QzZDZmZCIvPjxwYXRoIGQ9Im02OC4yNiAyMC4yNmMxLjM4IDEuMzggMi4wNiAyLjA2IDIuNTYgMi44OC4xOC4yOC4zMi41Ni40Ni44NmgtMTYuODhjLTIuMjQgMC0zLjM2IDAtNC4yMi0uNDQtLjc0LS4zOC0xLjM2LTEtMS43NC0xLjc0LS40NC0uODYtLjQ0LTEuOTgtLjQ0LTQuMjJ2LTE2Ljg4MDAyOWMuMy4xNC41OC4yOC44Ni40NTk5OTkuODIuNSAxLjUgMS4xOCAyLjg4IDIuNTZ6IiBmaWxsPSIjOTM5YmY5Ii8+PHBhdGggY2xpcC1ydWxlPSJldmVub2RkIiBkPSJtMzQuNzYgNDIuMTZjLS43NC0uMy0xLjYtLjE0LTIuMTguNDRsLTguNTggOS40aC02Yy0xLjEgMC0yIC45LTIgMnYxMmMwIDEuMS45IDIgMiAyaDZsOC41OCA5LjQyYy41OC41OCAxLjQ0Ljc0IDIuMTguNDQuNzYtLjMyIDEuMjQtMS4wNiAxLjI0LTEuODZ2LTMyYzAtLjgtLjQ4LTEuNTQtMS4yNC0xLjg0em01LjI0IDMuODR2NGM1LjUyIDAgMTAgNC40OCAxMCAxMHMtNC40OCAxMC0xMCAxMHY0YzcuNzIgMCAxNC02LjI4IDE0LTE0cy02LjI4LTE0LTE0LTE0em0wIDhjMy4zIDAgNiAyLjcgNiA2cy0yLjcgNi02IDZ2LTRjMS4xIDAgMi0uOSAyLTJzLS45LTItMi0yeiIgZmlsbD0iIzU4NjVmMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+');
				background-size: 100%auto;
				background-repeat: no-repeat;
			}

			.discord-audio-attachment-audio-metadata-content {
				padding: 0 8px;
				flex: 1 1 auto;
				white-space: nowrap;
				overflow: hidden;
			}

			.discord-audio-attachment-audio-metadata-size {
				color: color-mix(in oklab, hsl(214 calc(1 * 8.1%) 61.2% / 1) 100%, black 0%);
				font-size: 12px;
				line-height: 16px;
				font-weight: 500;
				opacity: 0.7;
				white-space: nowrap;
				text-overflow: ellipsis;
				overflow: hidden;
			}

			.discord-audio-attachment-audio-element {
				display: none !important;
				position: absolute;
				width: 0;
				height: 0;
			}
		`];#f=t6(this,u,void 0);get href(){return this.#f}set href(e){this.#f=e}#v=(t6(this,d),t6(this,f,void 0));get name(){return this.#v}set name(e){this.#v=e}#b=(t6(this,p),t6(this,m,void 0));get bytes(){return this.#b}set bytes(e){this.#b=e}#y=(t6(this,g),t6(this,v,void 0));get bytesUnit(){return this.#y}set bytesUnit(e){this.#y=e}#l=(t6(this,b),t6(this,y,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){let e=this.name?.replaceAll(/\s/g,"_")?.replaceAll(/[^\w-]/g,"");return Y`<div class="discord-media-attachment-non-visual-media-item-container">
			<div class="discord-audio-attachment-non-visual-media-item">
				<div class="discord-media-attachment-mosaic-item-media">
					<div
						class=${eD({"discord-audio-attachment-wrapper-audio":!0,"discord-audio-attachment-light-theme":this.lightTheme})}
					>
						<div class="discord-audio-attachment-audio-metadata">
							<div class="discord-audio-attachment-audio-metadata-content">
								<discord-link
									href=${eH(this.href)}
									ref="noreferrer noopener"
									target="_blank"
									role="button"
									aria-label="Download"
								>
									${e}
								</discord-link>
								<div class="discord-audio-attachment-audio-metadata-size">
									${this.bytes}${eK(this.bytesUnit,()=>Y` ${this.bytesUnit}`,()=>null)}
								</div>
							</div>
						</div>
						<audio
							${eG(this.mediaComponentRef)}
							class="discord-audio-attachment-audio-element"
							preload="metadata"
							@progress=${this.displayBufferedAmount}
							@ended=${this.handleEnded}
						>
							<source src=${eH(this.href)} />
						</audio>
						<div class="discord-media-attachment-controls" style="transform: translateY(0%)">
							<div
								class="discord-media-attachment-video-button"
								tabindex="0"
								aria-label="${this.isPlaying?"Pause":"Play"}"
								role="button"
								@click=${this.handleClickPlayPauseIcon}
								@keydown=${this.handleSpaceToPlayPause}
							>
								${eK(this.hasEnded,()=>t0({class:"discord-media-attachment-control-icon"}),()=>eK(this.isPlaying,()=>tQ({class:"discord-media-attachment-control-icon"}),()=>tG({class:"discord-media-attachment-control-icon"})))}
							</div>
							<div class="discord-media-attachment-duration-time-wrapper">
								<span role="status" class="discord-media-attachment-duration-time-display">${this.currentPlaybackPosition}</span>
								<span
									role="separator"
									class="discord-media-attachment-duration-time-display discord-media-attachment-duration-time-separator"
									>/</span
								>
								<span class="discord-media-attachment-duration-time-display">${this.totalMediaDuration}</span>
							</div>
							<div class="discord-media-attachment-horizontal">
								<div class="discord-media-attachment-media-bar-interaction">
									<input
										type="range"
										${eG(this.seekSliderRef)}
										class="discord-media-attachment-playback-control"
										@input=${this.handleSeekSliderInput}
										@change=${this.handleSeekSliderChange}
										max="100"
										value="0"
									/>
								</div>
							</div>
							<div class="discord-media-attachment-flex">
								<div class="discord-media-attachment-flex-container">
									<div ${eG(this.volumeControlRef)} class="discord-media-attachment-button-slider">
										<div
											class="discord-media-attachment-volume-vertical"
											@mouseenter=${this.handleVolumeVerticalEnter}
											@mouseleave=${this.handleVolumeVerticalLeave}
										>
											<input
												${eG(this.volumeControlInputRef)}
												type="range"
												class="discord-media-attachment-volume-slider"
												@input=${this.handleVolumeSliderInput}
												max="100"
												value="100"
											/>
										</div>
									</div>
									<button
										aria-label="Control volume"
										type="button"
										class="discord-media-attachment-button"
										@focus=${this.handleVolumeVerticalFocus}
										@blur=${this.handleVolumeVerticalBlur}
										@mouseover=${this.handleVolumeVerticalEnter}
										@mouseout=${this.handleVolumeVerticalLeave}
										@click=${this.handleClickMuteIcon}
									>
										<div class="discord-media-attachment-button-content">
											${eK(0===this.currentVolume||this.isMuted,()=>t2({class:"discord-media-attachment-button-control-icon"}),()=>eK(this.currentVolume<=.5,()=>t4({class:"discord-media-attachment-button-control-icon"}),()=>t3({class:"discord-media-attachment-button-control-icon"})))}
										</div>
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="discord-button-download-attachment">
				<a
					class="discord-link-download-attachment"
					aria-label="Download"
					href="${eH(this.href)}"
					rel="noreferrer noopener"
					target="_blank"
					role="button"
					tabindex="0"
				>
					${tZ()}
				</a>
			</div>
		</div>`}constructor(){super(...arguments),t6(this,x)}static{t6(t,l)}},t})(),ne=Q`
	<path d="M7.4,11.17,4,8.62,5,7.26l2,1.53L10.64,4l1.36,1Z" fill="currentColor" />
`;function nt(e={}){return Y`<svg
		${e7(e)}
		class="discord-application-tag-verified"
		aria-label="Verified App"
		aria-hidden="false"
		width="16"
		height="16"
		viewBox="0 0 16 15.2"
		xmlns="http://www.w3.org/2000/svg"
	>
		${ne}
	</svg>`}var nn=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ni=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nr=(()=>{let e,t,n,i,r=[ev("discord-verified-author-tag")],o=[],s=em,a=[],l=[],h=[],u=[];return class extends s{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(s[Symbol.metadata]??null):void 0;n=[ex({type:Boolean})],i=[e$({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],nn(this,null,n,{kind:"accessor",name:"verified",static:!1,private:!1,access:{has:e=>"verified"in e,get:e=>e.verified,set:(e,t)=>{e.verified=t}},metadata:c},a,l),nn(this,null,i,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},h,u),nn(null,e={value:t},r,{kind:"class",name:t.name,metadata:c},null,o),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			background-color: #5865f2;
			color: #fff;
			font-size: 0.625em;
			margin-left: 4px;
			border-radius: 3px;
			line-height: 100%;
			text-transform: uppercase;
			display: inline-flex;
			align-items: center;
			height: 0.9375rem;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			border-radius: 0.1875rem;
		}

		:host .discord-application-tag-verified {
			display: inline-block;
			width: 0.9375rem;
			height: 0.9375rem;
			margin-left: -0.25rem;
		}

		:host([compact-mode]) {
			padding-left: 10px;
			padding-right: 4px;
			margin-right: 0.25rem;
			margin-left: 0px !important;
			margin-top: 0px !important;
		}

		:host([compact-mode]) .discord-application-tag-verified {
			margin-right: 0.7em;
			margin-left: -0.7em;
		}
	`;#x=ni(this,a,!1);get verified(){return this.#x}set verified(e){this.#x=e}#h=(ni(this,l),ni(this,h,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}render(){return Y`${eK(this.verified,()=>nt())}App`}constructor(){super(...arguments),ni(this,u)}static{ni(t,o)}},t})(),no="important",ns=" !"+no,na=eN(class extends eL{constructor(e){if(super(e),1!==e.type||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let i=e[n];return null==i?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(e,[t]){let{style:n}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?n.removeProperty(e):n[e]=null);for(let e in t){let i=t[e];if(null!=i){this.ft.add(e);let t="string"==typeof i&&i.endsWith(ns);e.includes("-")||t?n.setProperty(e,t?i.slice(0,-11):i,t?no:""):n[e]=i}}return X}});class nl extends Error{constructor(e){super(e),this.name="DiscordComponentsError"}}let nc=new Intl.DateTimeFormat("en-US",{day:"2-digit",month:"2-digit",year:"numeric"}),nh=new Intl.DateTimeFormat("en-US",{hour12:!0,hour:"2-digit",minute:"2-digit"}),nu=new Intl.DateTimeFormat("en-US",{hour12:!1,hour:"2-digit",minute:"2-digit"}),nd=e=>e instanceof Date?nc.format(e):e,nf=(e,t=!1)=>e instanceof Date?t?nu.format(e):nh.format(e):e;function np(e,t=!1,n=!1){if(!(e instanceof Date)&&"string"!=typeof e)throw TypeError("Timestamp prop must be a Date object or a string.");return t?nf(e,n):nd(e)}let nm=/\.(?<ext>bmp|jpe?g|png|gif|webp|tiff)$/i,ng=/(?:<(?<animated>a)?:(?<name>\w{2,32}):)?(?<id>\d{17,21})>?/;function nv(e){let t=ty.emojis?.[e];if(t)return t;let n=ng.exec(e);if(n?.groups){let{name:e,id:t,animated:i}=n.groups;return{name:e,url:`https://cdn.discordapp.com/emojis/${t}.${i?"gif":"png"}`}}}function nb(e){if(e)return tC.get(e)??e}var ny=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nx=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nw=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p,m,g=[ev("discord-author-info")],v=[],b=em,y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[],D=[],H=[],R=[],B=[],V=[],F=[],U=[];return class extends b{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(b[Symbol.metadata]??null):void 0;n=[ex()],i=[ex({type:Boolean})],r=[ex({type:Boolean})],o=[ex({type:Boolean,attribute:"official-app"})],s=[ex({type:Boolean})],a=[ex({attribute:"role-color"})],l=[ex({attribute:"role-icon"})],h=[ex({attribute:"role-name"})],u=[ex({attribute:"clan-icon"})],d=[ex({attribute:"clan-tag"})],f=[ex({type:Boolean})],p=[e$({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],m=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],ny(this,null,n,{kind:"accessor",name:"author",static:!1,private:!1,access:{has:e=>"author"in e,get:e=>e.author,set:(e,t)=>{e.author=t}},metadata:c},y,x),ny(this,null,i,{kind:"accessor",name:"bot",static:!1,private:!1,access:{has:e=>"bot"in e,get:e=>e.bot,set:(e,t)=>{e.bot=t}},metadata:c},w,k),ny(this,null,r,{kind:"accessor",name:"server",static:!1,private:!1,access:{has:e=>"server"in e,get:e=>e.server,set:(e,t)=>{e.server=t}},metadata:c},_,z),ny(this,null,o,{kind:"accessor",name:"officialApp",static:!1,private:!1,access:{has:e=>"officialApp"in e,get:e=>e.officialApp,set:(e,t)=>{e.officialApp=t}},metadata:c},M,S),ny(this,null,s,{kind:"accessor",name:"op",static:!1,private:!1,access:{has:e=>"op"in e,get:e=>e.op,set:(e,t)=>{e.op=t}},metadata:c},C,T),ny(this,null,a,{kind:"accessor",name:"roleColor",static:!1,private:!1,access:{has:e=>"roleColor"in e,get:e=>e.roleColor,set:(e,t)=>{e.roleColor=t}},metadata:c},E,A),ny(this,null,l,{kind:"accessor",name:"roleIcon",static:!1,private:!1,access:{has:e=>"roleIcon"in e,get:e=>e.roleIcon,set:(e,t)=>{e.roleIcon=t}},metadata:c},O,j),ny(this,null,h,{kind:"accessor",name:"roleName",static:!1,private:!1,access:{has:e=>"roleName"in e,get:e=>e.roleName,set:(e,t)=>{e.roleName=t}},metadata:c},P,I),ny(this,null,u,{kind:"accessor",name:"clanIcon",static:!1,private:!1,access:{has:e=>"clanIcon"in e,get:e=>e.clanIcon,set:(e,t)=>{e.clanIcon=t}},metadata:c},$,N),ny(this,null,d,{kind:"accessor",name:"clanTag",static:!1,private:!1,access:{has:e=>"clanTag"in e,get:e=>e.clanTag,set:(e,t)=>{e.clanTag=t}},metadata:c},L,D),ny(this,null,f,{kind:"accessor",name:"verified",static:!1,private:!1,access:{has:e=>"verified"in e,get:e=>e.verified,set:(e,t)=>{e.verified=t}},metadata:c},H,R),ny(this,null,p,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},B,V),ny(this,null,m,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},F,U),ny(null,e={value:t},g,{kind:"class",name:t.name,metadata:c},null,v),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			display: inline-flex;
			align-items: center;
			font-size: 16px;
			text-underline-offset: 1px;
			margin-right: 0.25rem;
		}

		:host .discord-author-username {
			color: #fff;
			font-size: 1em;
			font-weight: 500;
		}

		:host .discord-author-username:hover {
			text-decoration: underline;
			cursor: pointer;
		}

		:host([light-theme]) .discord-author-username {
			color: #23262a;
		}

		:host .discord-clan-tag {
			background-color: oklab(0.431937 0.00109309 -0.0132537 / 0.54);
			color: #fff;
			font-size: 12px;
			font-weight: 500;
			margin-left: 0.25rem;
			border-radius: 4px;
			line-height: 100%;
			text-transform: uppercase;
			display: inline-flex;
			width: max-content;
			gap: 0.25rem;
			justify-content: space-between;
			align-items: center;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			height: 1.2rem;
			min-width: 45px;
			line-height: 1rem !important;
			transition: background-color 100ms ease-in-out;
			cursor: pointer;
		}

		:host .discord-clan-tag:hover {
			background-color: oklab(0.431937 0.00109309 -0.0132537 / 0.34);
		}

		:host([light-theme]) .discord-clan-tag {
			background-color: hsl(0 calc(1 * 0%) 0.8%/0.09);
			color: #000;
		}

		:host([light-theme]) .discord-clan-tag:hover {
			background-color: hsl(0 calc(1 * 0%) 0.8%/0.03);
		}

		:host([compact-mode]) .discord-clan-tag {
			margin-left: 0rem;
		}

		:host .discord-clan-tag span,
		:host .discord-clan-tag svg,
		:host .discord-clan-tag img {
			user-select: none;
			-webkit-user-select: none;
		}

		:host .discord-application-tag {
			background-color: #5865f2;
			color: #fff;
			font-size: 0.625em;
			border-radius: 3px;
			line-height: 100%;
			text-transform: uppercase;

			/* Use flex layout to ensure both verified icon and "BOT" text are aligned to center */
			display: inline-flex;
			align-items: center;

			/* Styling taken through Inspect Element on Discord client for Windows */
			height: 0.9375rem;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			border-radius: 0.1875rem;
		}

		:host .discord-official-application {
			background-color: #5865f2;
			color: #fff;
			font-size: 0.625em;
			margin-left: 4px;
			border-radius: 3px;
			line-height: 100%;
			text-transform: uppercase;

			/* Use flex layout to ensure both verified icon and "BOT" text are aligned to center */
			display: flex;
			align-items: center;

			/* Styling taken through Inspect Element on Discord client for Windows */
			height: 0.9375rem;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			border-radius: 0.1875rem;
		}

		:host([compact-mode]) .discord-official-application {
			margin-right: 5px;
			margin-left: 0px !important;
		}

		:host .discord-application-tag.discord-application-tag-op {
			background-color: #c9cdfb;
			color: #4752c4;
			border-radius: 0.4rem;
		}

		:host .discord-author-role-icon {
			margin-left: 0.25rem;
			vertical-align: top;
			height: calc(1rem + 4px);
			width: calc(1rem + 4px);
		}

		:host([compact-mode]) .discord-author-username {
			margin-right: 0.25rem;
		}

		:host([compact-mode]) .discord-application-tag {
			padding-left: 10px;
			padding-right: 4px;
			margin-right: 0.25rem;
		}
	`;#w=nx(this,y,void 0);get author(){return this.#w}set author(e){this.#w=e}#k=(nx(this,x),nx(this,w,!1));get bot(){return this.#k}set bot(e){this.#k=e}#_=(nx(this,k),nx(this,_,!1));get server(){return this.#_}set server(e){this.#_=e}#z=(nx(this,z),nx(this,M,!1));get officialApp(){return this.#z}set officialApp(e){this.#z=e}#M=(nx(this,S),nx(this,C,!1));get op(){return this.#M}set op(e){this.#M=e}#S=(nx(this,T),nx(this,E,void 0));get roleColor(){return this.#S}set roleColor(e){this.#S=e}#C=(nx(this,A),nx(this,O,void 0));get roleIcon(){return this.#C}set roleIcon(e){this.#C=e}#T=(nx(this,j),nx(this,P,void 0));get roleName(){return this.#T}set roleName(e){this.#T=e}#E=(nx(this,I),nx(this,$,void 0));get clanIcon(){return this.#E}set clanIcon(e){this.#E=e}#A=(nx(this,N),nx(this,L,void 0));get clanTag(){return this.#A}set clanTag(e){this.#A=e}#x=(nx(this,D),nx(this,H,!1));get verified(){return this.#x}set verified(e){this.#x=e}#h=(nx(this,R),nx(this,B,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}#l=(nx(this,V),nx(this,F,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){let e=nb(this.clanIcon),t=this.clanTag?.slice(0,4);return Y`${eK(this.compactMode,()=>null,()=>Y`<span class="discord-author-username" style="${na({color:this.roleColor??void 0})}">${this.author}</span>`)}
		${eK(this.roleIcon&&!this.compactMode,()=>Y`<img
					class="discord-author-role-icon"
					src=${eH(this.roleIcon)}
					height="20"
					width="20"
					alt=${eH(this.roleName)}
					draggable="false"
				/>`)}
		${eK(this.bot&&!this.server&&!this.officialApp,()=>Y`<discord-verified-author-tag .verified=${this.verified}></discord-verified-author-tag>`)}
		${eK(this.server&&!this.bot&&!this.officialApp,()=>Y`<span class="discord-application-tag">Server</span>`)}
		${eK(this.officialApp&&!this.server&&!this.bot,()=>Y`<span class="discord-official-application">${nt()}OFFICIAL</span>`)}
		${eK(this.op,()=>Y`<span class="discord-application-tag discord-application-tag-op">OP</span>`)}
		${eK(this.compactMode,()=>Y`<span class="discord-author-username" style="${na({color:this.roleColor??void 0})}">${this.author}</span>`)}
		${eK(this.clanIcon&&this.clanTag&&this.clanTag?.length>0,()=>Y`
				<span class="discord-clan-tag">
					${"string"===e?Y`<img srcset=${eH(e)} alt=${eH(t)} width="12" height="12" draggable="false" />`:e}
					<span>${t}</span>
				</span>
			`)} `}constructor(){super(...arguments),nx(this,U)}static{nx(t,v)}},t})();var nk=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},n_=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nz=(()=>{let e,t,n=[ev("discord-bold")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;nk(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host > strong {
			font-weight: 700;
		}
	`;render(){return Y`
			<strong>
				<slot></slot>
			</strong>
		`}static{n_(t,i)}},t})(),nM=Q`
	<path
		fill="currentColor"
		d="M10 5V3H5.375C4.06519 3 3 4.06519 3 5.375V18.625C3 19.936 4.06519 21 5.375 21H18.625C19.936 21 21 19.936 21 18.625V14H19V19H5V5H10Z"
	/>
	<path fill="currentColor" d="M21 2.99902H14V4.99902H17.586L9.29297 13.292L10.707 14.706L19 6.41302V9.99902H21V2.99902Z"
	/>
`;var nS=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nC=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nT=(()=>{let e,t,n,i,r,o,s,a,l=[ev("discord-button")],h=[],u=em,d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[];return class extends u{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(u[Symbol.metadata]??null):void 0;n=[ex({reflect:!0,attribute:"emoji"})],i=[ex({reflect:!0,attribute:"emoji-name"})],r=[ex({reflect:!0,attribute:"url"})],o=[ex({type:Boolean,reflect:!0,attribute:"disabled"})],s=[ex({reflect:!0,attribute:"type"})],a=[ex({reflect:!0,attribute:"modal-id"})],nS(this,null,n,{kind:"accessor",name:"emoji",static:!1,private:!1,access:{has:e=>"emoji"in e,get:e=>e.emoji,set:(e,t)=>{e.emoji=t}},metadata:c},d,f),nS(this,null,i,{kind:"accessor",name:"emojiName",static:!1,private:!1,access:{has:e=>"emojiName"in e,get:e=>e.emojiName,set:(e,t)=>{e.emojiName=t}},metadata:c},p,m),nS(this,null,r,{kind:"accessor",name:"url",static:!1,private:!1,access:{has:e=>"url"in e,get:e=>e.url,set:(e,t)=>{e.url=t}},metadata:c},g,v),nS(this,null,o,{kind:"accessor",name:"disabled",static:!1,private:!1,access:{has:e=>"disabled"in e,get:e=>e.disabled,set:(e,t)=>{e.disabled=t}},metadata:c},b,y),nS(this,null,s,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},x,w),nS(this,null,a,{kind:"accessor",name:"modalId",static:!1,private:!1,access:{has:e=>"modalId"in e,get:e=>e.modalId,set:(e,t)=>{e.modalId=t}},metadata:c},k,_),nS(null,e={value:t},l,{kind:"class",name:t.name,metadata:c},null,h),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host > *:first-child {
			display: flex;
			justify-content: center;
			align-items: center;
			cursor: pointer;
			margin: 4px 8px 4px 0;
			padding: 2px 16px;
			width: auto;
			height: 32px;
			min-width: 60px;
			min-height: 32px;
			-webkit-transition:
				background-color 0.17s ease,
				color 0.17s ease;
			transition:
				background-color 0.17s ease,
				color 0.17s ease;
			border-radius: 3px;
			font-size: 14px;
			font-weight: 500;
			line-height: 16px;
			text-decoration: none !important;
			/* CSS Reset to unset button styling */
			border-width: unset;
			border-style: unset;
			border-color: unset;
			border-image: unset;
			box-sizing: unset;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
		}

		.success {
			color: #fff;
			background-color: #3ba55d;
		}

		.success.hoverable:hover {
			background-color: #2d7d46;
		}

		.destructive {
			color: #fff;
			background-color: #ed4245;
		}

		.destructive.hoverable:hover {
			background-color: #c03537;
		}

		.primary {
			color: #fff;
			background-color: #5865f2;
		}

		.primary.hoverable:hover {
			background-color: #4752c4;
		}

		.secondary {
			color: #fff;
			background-color: #4f545c;
		}

		.secondary.hoverable:hover {
			background-color: #5d6269;
		}

		.disabled {
			cursor: not-allowed !important;
			opacity: 0.5;
		}

		.launch {
			margin-left: 8px;
		}

		.emoji {
			margin-right: 4px;
			object-fit: contain;
			width: 1.375em;
			height: 1.375em;
			vertical-align: bottom;
		}
	`;#O=nC(this,d,void 0);get emoji(){return this.#O}set emoji(e){this.#O=e}#j=(nC(this,f),nC(this,p,"emoji"));get emojiName(){return this.#j}set emojiName(e){this.#j=e}#P=(nC(this,m),nC(this,g,void 0));get url(){return this.#P}set url(e){this.#P=e}#I=(nC(this,v),nC(this,b,!1));get disabled(){return this.#I}set disabled(e){this.#I=e}#g=(nC(this,y),nC(this,x,"secondary"));get type(){return this.#g}set type(e){this.#g=e}#$=(nC(this,w),nC(this,k,void 0));get modalId(){return this.#$}set modalId(e){this.#$=e}validButtonTypes=(nC(this,_),new Set(["primary","secondary","success","destructive"]));checkType(){if(this.type){if("string"!=typeof this.type)throw TypeError("DiscordButton `type` prop must be a string.");if(!this.validButtonTypes.has(this.type))throw RangeError("DiscordButton `type` prop must be one of: 'primary', 'secondary', 'success', 'destructive'")}}checkParentElement(){if(this.parentElement?.tagName.toLowerCase()!=="discord-action-row")throw new nl("All <discord-button> components must be direct children of <discord-action-row>.")}handleButtonClick(){if(this.modalId){let e=this.parentElement?.parentElement?.parentElement?.parentElement;if(e?.tagName?.toLowerCase()==="discord-messages"){let t=e?.querySelector("discord-modal"),n=t?.shadowRoot?.querySelector(`dialog#${this.modalId}`),i=n?.querySelector("div.discord-modal-box");if(n instanceof HTMLDialogElement&&i instanceof HTMLDivElement&&(n.showModal(),i.style.display="flex",t)){let e=globalThis.getComputedStyle(globalThis.document.body).overflow;t.originalBodyOverflow=e,globalThis.document.body.style.overflow="hidden"}}}}render(){this.checkType(),this.checkParentElement();let e=this.url&&!this.disabled,t=Y`
			${eK(this.emoji,()=>Y`<img src=${this.emoji} alt=${this.emojiName} draggable="true" class="emoji" />`)}
			<span>
				<slot></slot>
			</span>
			${eK(this.url,()=>(function(e={}){return Y`<svg ${e7(e)} class="discord-button-launch" aria-hidden="false" width="16" height="16" viewBox="0 0 24 24">
		${nM}
	</svg>`})())}
		`;return e?Y`<a class="secondary" href=${this.url} target="_blank" rel="noopener noreferrer">${t}</a>`:Y`<button
			class=${eD({[this.type]:!0,disabled:this.disabled,hoverable:!this.disabled})}
			@click=${this.handleButtonClick}
		>
			${t}
		</button>`}static{nC(t,h)}},t})();var nE=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nA=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nO=(()=>{let e,t,n,i,r,o=[ev("discord-code")],s=[],a=em,l=[],h=[],u=[],d=[],f=[],p=[];return class extends a{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;n=[ex({type:Boolean,reflect:!0})],i=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],r=[ex({type:Boolean,reflect:!0})],nE(this,null,n,{kind:"accessor",name:"multiline",static:!1,private:!1,access:{has:e=>"multiline"in e,get:e=>e.multiline,set:(e,t)=>{e.multiline=t}},metadata:c},l,h),nE(this,null,i,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},u,d),nE(this,null,r,{kind:"accessor",name:"embed",static:!1,private:!1,access:{has:e=>"embed"in e,get:e=>e.embed,set:(e,t)=>{e.embed=t}},metadata:c},f,p),nE(null,e={value:t},o,{kind:"class",name:t.name,metadata:c},null,s),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			background-color: #2f3136;
			white-space: break-spaces;
			font-family:
				Consolas,
				Andale Mono WT,
				Andale Mono,
				Lucida Console,
				Lucida Sans Typewriter,
				DejaVu Sans Mono,
				Bitstream Vera Sans Mono,
				Liberation Mono,
				Nimbus Mono L,
				Monaco,
				Courier New,
				Courier,
				monospace;
			border-radius: 3px;
		}

		code {
			padding: 0.2em;
			margin: -0.2em;
			border-radius: 3px;
			border: none;
			font-size: 85%;
			text-indent: 0;
			white-space: pre-wrap;
		}

		:host([multiline]) code {
			display: block;
			width: 90%;
			font-size: 0.875rem;
			line-height: 1.125rem;
			padding: 0.5em;
			background: #2b2d31;
			border: 1px solid #1e1f22;
		}

		:host([embed]) code {
			background-color: #1e1f22;
		}

		:host([embed][multiline]) code {
			display: block;
			width: 100%;
			padding: 7px;
			border-radius: 4px;
			background: #1e1f22;
		}

		:host([light-theme]) code {
			border-color: #e3e5e8;
			background-color: #f2f3f5;
		}

		:host([light-theme][embed]) code {
			background-color: #e3e5e8;
		}
	`;#N=nA(this,l,!1);get multiline(){return this.#N}set multiline(e){this.#N=e}#l=(nA(this,h),nA(this,u,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#L=(nA(this,d),nA(this,f,!1));get embed(){return this.#L}set embed(e){this.#L=e}render(){return this.multiline?Y`<discord-pre ?embed=${this.embed}
				><code><slot></slot></code
			></discord-pre>`:Y`<code><slot></slot></code>`}constructor(){super(...arguments),nA(this,p)}static{nA(t,s)}},t})(),nj=Q`
	<path
		fill="currentColor"
		d="M56 50.6667V13.3333C56 10.4 53.6 8 50.6667 8H13.3333C10.4 8 8 10.4 8 13.3333V50.6667C8 53.6 10.4 56 13.3333 56H50.6667C53.6 56 56 53.6 56 50.6667ZM22.6667 36L29.3333 44.0267L38.6667 32L50.6667 48H13.3333L22.6667 36Z"
	/>
`;function nP(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="64" height="64" viewBox="0 0 64 64">${nj}</svg>`}let nI=Q`
	<path
		fill="currentColor"
		fill-rule="evenodd"
		clip-rule="evenodd"
		d="M5 3C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5ZM16.8995 8.41419L15.4853 6.99998L7 15.4853L8.41421 16.8995L16.8995 8.41419Z"
	/>
`;function n$(e){return Y`<svg ${e7(e||{})} class="discord-command-icon" aria-hidden="false" width="24" height="24" viewBox="0 0 24 24">
		${nI}
	</svg>`}let nN=Q`
	<path
		d="M0.809739 3.59646L5.12565 0.468433C5.17446 0.431163 5.23323 0.408043 5.2951 0.401763C5.35698 0.395482 5.41943 0.406298 5.4752 0.432954C5.53096 0.45961 5.57776 0.50101 5.61013 0.552343C5.64251 0.603676 5.65914 0.662833 5.6581 0.722939V2.3707C10.3624 2.3707 11.2539 5.52482 11.3991 7.21174C11.4028 7.27916 11.3848 7.34603 11.3474 7.40312C11.3101 7.46021 11.2554 7.50471 11.1908 7.53049C11.1262 7.55626 11.0549 7.56204 10.9868 7.54703C10.9187 7.53201 10.857 7.49695 10.8104 7.44666C8.72224 5.08977 5.6581 5.63359 5.6581 5.63359V7.28135C5.65831 7.34051 5.64141 7.39856 5.60931 7.44894C5.5772 7.49932 5.53117 7.54004 5.4764 7.5665C5.42163 7.59296 5.3603 7.60411 5.29932 7.59869C5.23834 7.59328 5.18014 7.57151 5.13128 7.53585L0.809739 4.40892C0.744492 4.3616 0.691538 4.30026 0.655067 4.22975C0.618596 4.15925 0.599609 4.08151 0.599609 4.00269C0.599609 3.92386 0.618596 3.84612 0.655067 3.77562C0.691538 3.70511 0.744492 3.64377 0.809739 3.59646Z"
		fill="currentColor"
	/>
`;var nL=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nD=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nH=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p,m,g,v,b,y,x,w=[ev("discord-reply")],k=[],_=em,z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[],D=[],H=[],R=[],B=[],V=[],F=[],U=[],W=[],q=[],J=[],Z=[],Q=[],X=[],G=[],K=[],ee=[],et=[],en=[],ei=[],er=[],eo=[],es=[];return class extends _{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(_[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex()],o=[ex({type:Boolean})],s=[ex({type:Boolean})],a=[ex({type:Boolean,attribute:"official-app"})],l=[ex({type:Boolean})],h=[ex({type:Boolean})],u=[ex({type:Boolean})],d=[ex({attribute:"role-color"})],f=[ex({type:Boolean})],p=[ex({type:Boolean})],m=[ex({type:Boolean})],g=[ex({attribute:"clan-icon"})],v=[ex({attribute:"clan-tag"})],b=[ex({type:Boolean,reflect:!0})],y=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],x=[e$({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],nL(this,null,n,{kind:"accessor",name:"profile",static:!1,private:!1,access:{has:e=>"profile"in e,get:e=>e.profile,set:(e,t)=>{e.profile=t}},metadata:c},z,M),nL(this,null,i,{kind:"accessor",name:"author",static:!1,private:!1,access:{has:e=>"author"in e,get:e=>e.author,set:(e,t)=>{e.author=t}},metadata:c},S,C),nL(this,null,r,{kind:"accessor",name:"avatar",static:!1,private:!1,access:{has:e=>"avatar"in e,get:e=>e.avatar,set:(e,t)=>{e.avatar=t}},metadata:c},T,E),nL(this,null,o,{kind:"accessor",name:"bot",static:!1,private:!1,access:{has:e=>"bot"in e,get:e=>e.bot,set:(e,t)=>{e.bot=t}},metadata:c},A,O),nL(this,null,s,{kind:"accessor",name:"server",static:!1,private:!1,access:{has:e=>"server"in e,get:e=>e.server,set:(e,t)=>{e.server=t}},metadata:c},j,P),nL(this,null,a,{kind:"accessor",name:"officialApp",static:!1,private:!1,access:{has:e=>"officialApp"in e,get:e=>e.officialApp,set:(e,t)=>{e.officialApp=t}},metadata:c},I,$),nL(this,null,l,{kind:"accessor",name:"op",static:!1,private:!1,access:{has:e=>"op"in e,get:e=>e.op,set:(e,t)=>{e.op=t}},metadata:c},N,L),nL(this,null,h,{kind:"accessor",name:"verified",static:!1,private:!1,access:{has:e=>"verified"in e,get:e=>e.verified,set:(e,t)=>{e.verified=t}},metadata:c},D,H),nL(this,null,u,{kind:"accessor",name:"edited",static:!1,private:!1,access:{has:e=>"edited"in e,get:e=>e.edited,set:(e,t)=>{e.edited=t}},metadata:c},R,B),nL(this,null,d,{kind:"accessor",name:"roleColor",static:!1,private:!1,access:{has:e=>"roleColor"in e,get:e=>e.roleColor,set:(e,t)=>{e.roleColor=t}},metadata:c},V,F),nL(this,null,f,{kind:"accessor",name:"command",static:!1,private:!1,access:{has:e=>"command"in e,get:e=>e.command,set:(e,t)=>{e.command=t}},metadata:c},U,W),nL(this,null,p,{kind:"accessor",name:"attachment",static:!1,private:!1,access:{has:e=>"attachment"in e,get:e=>e.attachment,set:(e,t)=>{e.attachment=t}},metadata:c},q,J),nL(this,null,m,{kind:"accessor",name:"mentions",static:!1,private:!1,access:{has:e=>"mentions"in e,get:e=>e.mentions,set:(e,t)=>{e.mentions=t}},metadata:c},Z,Q),nL(this,null,g,{kind:"accessor",name:"clanIcon",static:!1,private:!1,access:{has:e=>"clanIcon"in e,get:e=>e.clanIcon,set:(e,t)=>{e.clanIcon=t}},metadata:c},X,G),nL(this,null,v,{kind:"accessor",name:"clanTag",static:!1,private:!1,access:{has:e=>"clanTag"in e,get:e=>e.clanTag,set:(e,t)=>{e.clanTag=t}},metadata:c},K,ee),nL(this,null,b,{kind:"accessor",name:"deleted",static:!1,private:!1,access:{has:e=>"deleted"in e,get:e=>e.deleted,set:(e,t)=>{e.deleted=t}},metadata:c},et,en),nL(this,null,y,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},ei,er),nL(this,null,x,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},eo,es),nL(null,e={value:t},w,{kind:"class",name:t.name,metadata:c},null,k),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #b9bbbe;
			display: flex;
			font-size: 0.875rem;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;

			padding-top: 2px;
			margin-left: 56px;
			margin-bottom: 4px;
			align-items: center;
			line-height: 1.125rem;
			position: relative;
			white-space: pre;
			user-select: none;
		}

		:host([light-theme]) {
			color: #4f5660;
		}

		:host([compact-mode]),
		:host([deleted]) {
			margin-left: 62px;
			margin-bottom: 0;
		}

		:host:before {
			content: '';
			display: block;
			position: absolute;
			top: 50%;
			right: 100%;
			bottom: 0;
			left: -36px;
			margin-right: 4px;
			margin-top: -1px;
			margin-left: -1px;
			margin-bottom: -2px;
			border-left: 2px solid #4f545c !important;
			border-bottom: 0 solid #4f545c !important;
			border-right: 0 solid #4f545c !important;
			border-top: 2px solid #4f545c !important;
			border-top-left-radius: 6px;
		}

		:host([light-theme]):before {
			border-color: #747f8d !important;
		}

		.discord-replied-message-avatar,
		.discord-reply-badge {
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			width: 16px;
			height: 16px;
			border-radius: 50%;
			user-select: none;
			margin-right: 0.25rem;
		}

		.discord-reply-badge {
			display: flex;
			align-items: center;
			justify-content: center;
			color: #b9bbbe;
			background: #202225;
		}

		:host([light-theme]) .discord-reply-badge {
			color: #4f5660;
			background: #e3e5e8;
		}

		:host .discord-clan-tag {
			background-color: oklab(0.431937 0.00109309 -0.0132537 / 0.8);
			color: #fff;
			font-size: 12px;
			font-weight: 500;
			margin-right: 0.25rem;
			border-radius: 4px;
			line-height: 100%;
			text-transform: uppercase;
			justify-content: space-between;
			display: inline-flex;
			align-items: center;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			height: 1.2rem;
			opacity: 0.55;
			transition: background-color 100ms ease-in-out;
			cursor: pointer;
		}

		:host .discord-clan-tag:hover {
			background-color: oklab(0.431937 0.00109309 -0.0132537 / 0.5);
		}

		:host([light-theme]) .discord-clan-tag {
			opacity: 0.65;
			background-color: hsl(0 calc(1 * 0%) 0.8%/0.09);
			color: #000;
		}

		:host([light-theme]) .discord-clan-tag:hover {
			background-color: hsl(0 calc(1 * 0%) 0.8%/0.03);
		}

		:host .discord-clan-tag svg,
		:host .discord-clan-tag img {
			display: inline-flex;
			align-items: center;
			margin-right: 0.25rem;
			right: 0.25rem;
		}

		:host .discord-clan-tag span {
			display: inline-flex;
			align-items: center;
			user-select: none;
			-webkit-user-select: none;
			line-height: 1rem !important;
		}

		.discord-application-tag {
			background-color: hsl(235, 85.6%, 64.7%);
			color: #fff;
			font-size: 0.625rem;
			margin-right: 0.25rem;
			line-height: 100%;
			text-transform: uppercase;

			/* Use flex layout to ensure both verified icon and "BOT" text are aligned to center */
			display: flex;
			align-items: center;

			/* Styling taken through Inspect Element on Discord client for Windows */
			height: 0.9375rem;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			border-radius: 0.1875rem;
		}

		:host([compact-mode]) .discord-application-tag {
			margin-right: 0.25rem;
		}

		.discord-application-tag .discord-application-tag-verified {
			width: 0.9375rem;
			height: 0.9375rem;
			margin-left: -0.1rem;
		}

		.discord-application-tag.discord-application-tag-op {
			background-color: #c9cdfb;
			color: #4752c4;
			border-radius: 0.4rem;
		}

		.discord-replied-message-username {
			flex-shrink: 0;
			font-size: inherit;
			line-height: inherit;
			margin-right: 0.25rem;
			opacity: 0.64;
			font-weight: 500;
			color: #fff;
		}

		.discord-replied-message-username:hover {
			text-decoration: underline;
			cursor: pointer;
		}

		.discord-replied-message-content {
			color: inherit;
			font-size: inherit;
			line-height: inherit;
			white-space: pre;
			text-overflow: ellipsis;
			user-select: none;
			cursor: pointer;
		}

		.discord-replied-deleted-message-content {
			color: inherit;
			font-size: inherit;
			line-height: inherit;
			white-space: pre;
			text-overflow: ellipsis;
		}

		.discord-message-edited {
			color: #72767d;
			font-size: 10px;
		}

		:host([light-theme]) .discord-message-edited {
			color: #99aab5;
		}

		.discord-replied-message-content:hover {
			color: #fff;
		}

		:host([light-theme]) .discord-replied-message-content:hover {
			color: #000;
		}

		:host .discord-replied-message-content .discord-message-edited {
			margin-left: 0.25rem;
		}

		.discord-replied-message-content-icon {
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			width: 20px;
			height: 20px;
			margin-left: 4px;
		}
	`;#D=nD(this,z,void 0);get profile(){return this.#D}set profile(e){this.#D=e}#w=(nD(this,M),nD(this,S,"User"));get author(){return this.#w}set author(e){this.#w=e}#H=(nD(this,C),nD(this,T,void 0));get avatar(){return this.#H}set avatar(e){this.#H=e}#k=(nD(this,E),nD(this,A,!1));get bot(){return this.#k}set bot(e){this.#k=e}#_=(nD(this,O),nD(this,j,!1));get server(){return this.#_}set server(e){this.#_=e}#z=(nD(this,P),nD(this,I,!1));get officialApp(){return this.#z}set officialApp(e){this.#z=e}#M=(nD(this,$),nD(this,N,!1));get op(){return this.#M}set op(e){this.#M=e}#x=(nD(this,L),nD(this,D,!1));get verified(){return this.#x}set verified(e){this.#x=e}#R=(nD(this,H),nD(this,R,!1));get edited(){return this.#R}set edited(e){this.#R=e}#S=(nD(this,B),nD(this,V,void 0));get roleColor(){return this.#S}set roleColor(e){this.#S=e}#B=(nD(this,F),nD(this,U,!1));get command(){return this.#B}set command(e){this.#B=e}#V=(nD(this,W),nD(this,q,!1));get attachment(){return this.#V}set attachment(e){this.#V=e}#F=(nD(this,J),nD(this,Z,!1));get mentions(){return this.#F}set mentions(e){this.#F=e}#E=(nD(this,Q),nD(this,X,void 0));get clanIcon(){return this.#E}set clanIcon(e){this.#E=e}#A=(nD(this,G),nD(this,K,void 0));get clanTag(){return this.#A}set clanTag(e){this.#A=e}#U=(nD(this,ee),nD(this,et,!1));get deleted(){return this.#U}set deleted(e){this.#U=e}#l=(nD(this,en),nD(this,ei,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#h=(nD(this,er),nD(this,eo,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}resolveAvatar(e){return tk[e]??e??tk.default}render(){let e={author:this.author,bot:this.bot,verified:this.verified,officialApp:this.officialApp,op:this.op,server:this.server,roleColor:this.roleColor,clanIcon:this.clanIcon,clanTag:this.clanTag},t=Reflect.get(t_,this.profile)??{},n={...e,...t,avatar:this.resolveAvatar(t.avatar??this.avatar)},i=nb(n.clanIcon),r=n.clanTag?.slice(0,4),o=Y`
			${eK(n.bot&&!n.server&&!n.officialApp,()=>Y`<span class="discord-application-tag">${n.verified?nt():""}App</span>`)}
			${eK(n.server&&!n.bot&&!n.officialApp,()=>Y`<span class="discord-application-tag">Server</span>`)}
			${eK(n.officialApp&&!n.server&&!n.bot,()=>Y`<span class="discord-application-tag">${nt()}OFFICIAL</span>`)}
		`;return Y`${eK(this.compactMode||this.deleted,()=>Y`<div class="discord-reply-badge">${(function(e={}){return Y`<svg ${e7(e)} class="discord-reply-icon" aria-hidden="false" width="12" height="8" viewBox="0 0 12 8">${nN}</svg>`})()}</div>`,()=>Y`<img class="discord-replied-message-avatar" src="${eH(n.avatar)}" alt="${eH(n.author)}" />`)}
		${eK(this.deleted,()=>Y`<div class="discord-replied-deleted-message-content"><em>Original message was deleted</em></div>`,()=>Y`${o}
					<span class="discord-replied-message-username" style=${na({color:n.roleColor})}
						>${eK(this.mentions,()=>"@")}${n.author}</span
					>
					${eK(n.clanIcon&&n.clanTag&&n.clanTag?.length>0,()=>Y`<span class="discord-clan-tag">
								${"string"===i?Y`<img
											srcset=${eH(i)}
											alt=${eH(r)}
											width="12"
											height="12"
											draggable="false"
										/>`:i}
								<span>${r}</span>
							</span>`)}
					<!-- display: inline -->
					<div class="discord-replied-message-content"
						><slot></slot>${eK(this.edited,()=>Y`<span class="discord-message-edited">(edited)</span>`)}</div
					>
					${eK(this.command,()=>n$({class:"discord-replied-message-content-icon"}),()=>eK(this.attachment,()=>nP({class:"discord-replied-message-content-icon"})))}`)}`}constructor(){super(...arguments),nD(this,es)}static{nD(t,k)}},t})(),nR=Q`
	<path d="M4.61241 0L6 0.845294L1.38759 10L0 9.15471L4.61241 0Z" fill="currentColor" />
`,nB=Q`
	<path fill="currentColor" d="M2.06 7.61c-.25.95.31 1.92 1.26 2.18l4.3 1.15c.94.25 1.91-.31 2.17-1.26l1.15-4.3c.25-.94-.31-1.91-1.26-2.17l-4.3-1.15c-.94-.25-1.91.31-2.17 1.26l-1.15 4.3ZM12.98 7.87a2 2 0 0 0 1.75 2.95H20a2 2 0 0 0 1.76-2.95l-2.63-4.83a2 2 0 0 0-3.51 0l-2.63 4.83ZM5.86 13.27a.89.89 0 0 1 1.28 0l.75.77a.9.9 0 0 0 .54.26l1.06.12c.5.06.85.52.8 1.02l-.13 1.08c-.02.2.03.42.14.6l.56.92c.27.43.14 1-.28 1.26l-.9.58a.92.92 0 0 0-.37.48l-.36 1.02a.9.9 0 0 1-1.15.57l-1-.36a.89.89 0 0 0-.6 0l-1 .36a.9.9 0 0 1-1.15-.57l-.36-1.02a.92.92 0 0 0-.37-.48l-.9-.58a.93.93 0 0 1-.28-1.26l.56-.93c.11-.17.16-.38.14-.59l-.12-1.08c-.06-.5.3-.96.8-1.02l1.05-.12a.9.9 0 0 0 .54-.26l.75-.77ZM18.52 13.71a1.1 1.1 0 0 0-2.04 0l-.46 1.24c-.19.5-.57.88-1.07 1.07l-1.24.46a1.1 1.1 0 0 0 0 2.04l1.24.46c.5.19.88.57 1.07 1.07l.46 1.24c.35.95 1.7.95 2.04 0l.46-1.24c.19-.5.57-.88 1.07-1.07l1.24-.46a1.1 1.1 0 0 0 0-2.04l-1.24-.46a1.8 1.8 0 0 1-1.07-1.07l-.46-1.24Z">
	</path>
`,nV=Q`
	<path fill="currentColor" d="M5.3 9.3a1 1 0 0 1 1.4 0l5.3 5.29 5.3-5.3a1 1 0 1 1 1.4 1.42l-6 6a1 1 0 0 1-1.4 0l-6-6a1 1 0 0 1 0-1.42Z"></path>
`;function nF(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
		${nV}
	</svg>`}let nU=Q`
	<path fill="color-mix( in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%" d="M12 22a10 10 0 1 0-8.45-4.64c.13.19.11.44-.04.61l-2.06 2.37A1 1 0 0 0 2.2 22H12Z" class="">
    </path>
`;var nW=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nq=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nJ=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p,m,g,v,b,y,x,w,k,_=[ev("discord-command")],z=[],M=em,S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[],D=[],H=[],R=[],B=[],V=[],F=[],U=[],W=[],q=[],J=[],Z=[],Q=[],X=[],G=[],K=[],ee=[],et=[],en=[],ei=[],er=[],eo=[],es=[],ea=[],el=[],ec=[],eh=[],eu=[],ed=[];return class extends M{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(M[Symbol.metadata]??null):void 0;n=[ex({attribute:"profile"})],i=[ex({attribute:"author"})],r=[ex({attribute:"avatar"})],o=[ex({attribute:"role-color"})],s=[ex({attribute:"command"})],a=[ex({attribute:"type"})],l=[ex({attribute:"context-user-profile"})],h=[ex({attribute:"context-user-name"})],u=[ex({attribute:"context-user-image"})],d=[ex({attribute:"context-user-role-color"})],f=[ex({type:Boolean,attribute:"context-user-bot"})],p=[ex({type:Boolean,attribute:"context-user-bot-verified"})],m=[ex({type:Boolean,attribute:"context-command-reply"})],g=[ex({type:Boolean,attribute:"context-attachment-reply"})],v=[ex({type:String,attribute:"context-message-reply"})],b=[ex({type:Boolean,attribute:"context-message-deleted"})],y=[ex({type:Boolean,attribute:"context-user-application-official"})],x=[ex({type:Boolean,attribute:"context-user-server"})],w=[e$({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],k=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],nW(this,null,n,{kind:"accessor",name:"profile",static:!1,private:!1,access:{has:e=>"profile"in e,get:e=>e.profile,set:(e,t)=>{e.profile=t}},metadata:c},S,C),nW(this,null,i,{kind:"accessor",name:"author",static:!1,private:!1,access:{has:e=>"author"in e,get:e=>e.author,set:(e,t)=>{e.author=t}},metadata:c},T,E),nW(this,null,r,{kind:"accessor",name:"avatar",static:!1,private:!1,access:{has:e=>"avatar"in e,get:e=>e.avatar,set:(e,t)=>{e.avatar=t}},metadata:c},A,O),nW(this,null,o,{kind:"accessor",name:"roleColor",static:!1,private:!1,access:{has:e=>"roleColor"in e,get:e=>e.roleColor,set:(e,t)=>{e.roleColor=t}},metadata:c},j,P),nW(this,null,s,{kind:"accessor",name:"command",static:!1,private:!1,access:{has:e=>"command"in e,get:e=>e.command,set:(e,t)=>{e.command=t}},metadata:c},I,$),nW(this,null,a,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},N,L),nW(this,null,l,{kind:"accessor",name:"contextUserProfile",static:!1,private:!1,access:{has:e=>"contextUserProfile"in e,get:e=>e.contextUserProfile,set:(e,t)=>{e.contextUserProfile=t}},metadata:c},D,H),nW(this,null,h,{kind:"accessor",name:"contextUserName",static:!1,private:!1,access:{has:e=>"contextUserName"in e,get:e=>e.contextUserName,set:(e,t)=>{e.contextUserName=t}},metadata:c},R,B),nW(this,null,u,{kind:"accessor",name:"contextUserAvatar",static:!1,private:!1,access:{has:e=>"contextUserAvatar"in e,get:e=>e.contextUserAvatar,set:(e,t)=>{e.contextUserAvatar=t}},metadata:c},V,F),nW(this,null,d,{kind:"accessor",name:"contextUserRoleColor",static:!1,private:!1,access:{has:e=>"contextUserRoleColor"in e,get:e=>e.contextUserRoleColor,set:(e,t)=>{e.contextUserRoleColor=t}},metadata:c},U,W),nW(this,null,f,{kind:"accessor",name:"contextUserBot",static:!1,private:!1,access:{has:e=>"contextUserBot"in e,get:e=>e.contextUserBot,set:(e,t)=>{e.contextUserBot=t}},metadata:c},q,J),nW(this,null,p,{kind:"accessor",name:"contextUserBotVerified",static:!1,private:!1,access:{has:e=>"contextUserBotVerified"in e,get:e=>e.contextUserBotVerified,set:(e,t)=>{e.contextUserBotVerified=t}},metadata:c},Z,Q),nW(this,null,m,{kind:"accessor",name:"contextCommandReply",static:!1,private:!1,access:{has:e=>"contextCommandReply"in e,get:e=>e.contextCommandReply,set:(e,t)=>{e.contextCommandReply=t}},metadata:c},X,G),nW(this,null,g,{kind:"accessor",name:"contextAttachmentReply",static:!1,private:!1,access:{has:e=>"contextAttachmentReply"in e,get:e=>e.contextAttachmentReply,set:(e,t)=>{e.contextAttachmentReply=t}},metadata:c},K,ee),nW(this,null,v,{kind:"accessor",name:"contextMessageReply",static:!1,private:!1,access:{has:e=>"contextMessageReply"in e,get:e=>e.contextMessageReply,set:(e,t)=>{e.contextMessageReply=t}},metadata:c},et,en),nW(this,null,b,{kind:"accessor",name:"contextMessageDeleted",static:!1,private:!1,access:{has:e=>"contextMessageDeleted"in e,get:e=>e.contextMessageDeleted,set:(e,t)=>{e.contextMessageDeleted=t}},metadata:c},ei,er),nW(this,null,y,{kind:"accessor",name:"contextUserOfficialApplication",static:!1,private:!1,access:{has:e=>"contextUserOfficialApplication"in e,get:e=>e.contextUserOfficialApplication,set:(e,t)=>{e.contextUserOfficialApplication=t}},metadata:c},eo,es),nW(this,null,x,{kind:"accessor",name:"contextUserServer",static:!1,private:!1,access:{has:e=>"contextUserServer"in e,get:e=>e.contextUserServer,set:(e,t)=>{e.contextUserServer=t}},metadata:c},ea,el),nW(this,null,w,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},ec,eh),nW(this,null,k,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},eu,ed),nW(null,e={value:t},_,{kind:"class",name:t.name,metadata:c},null,z),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=[nH.styles,c`
			:host .discord-slash-command-name {
				color: color-mix(in oklab, hsl(200 calc(1 * 100%) 49.4% / 1) 100%, black 0%) !important;
				font-weight: 500;
				background-color: #3c4270;
				border-radius: 3px;
				display: flex;
				padding: 0 5px;
				align-items: center;
				gap: 2px;
				cursor: default;
			}

			:host .discord-slash-command-name:hover {
				color: #fffffd !important;
				background-color: #5865f2;
			}

			.discord-context-command-name {
				color: color-mix(in oklab, hsl(200 calc(1 * 100%) 49.4% / 1) 100%, black 0%) !important;
				opacity: 0.64;
				cursor: default;
				font-weight: 500;
			}

			.discord-arrow-right-icon {
				transform: rotate(267deg);
				width: 12px;
				height: 12px;
				fill: none;
				margin-right: 2px;
				margin-left: 2px;
				margin-top: 3px;
			}

			.discord-context-user {
				display: flex;
				align-items: center;
				margin-top: 3px;
			}

			.discord-message-margintop {
				margin-top: 3px;
			}

			:host .discord-message-deleted {
				color: rgb(185, 187, 190) !important;
				cursor: default;
			}

			:host .discord-replied-message-username {
				margin-right: 0;
			}

			:host([light-theme]) .discord-replied-message-username {
				color: rgb(46, 51, 56);
			}

			:host([compact-mode]) .discord-context-user {
				display: flex;
				align-items: center;
				margin: 0 !important;
			}

			:host([compact-mode]) .discord-message-margintop {
				margin-top: 0 !important;
			}
		`];#D=nq(this,S,void 0);get profile(){return this.#D}set profile(e){this.#D=e}#w=(nq(this,C),nq(this,T,"User"));get author(){return this.#w}set author(e){this.#w=e}#H=(nq(this,E),nq(this,A,void 0));get avatar(){return this.#H}set avatar(e){this.#H=e}#S=(nq(this,O),nq(this,j,void 0));get roleColor(){return this.#S}set roleColor(e){this.#S=e}#B=(nq(this,P),nq(this,I,void 0));get command(){return this.#B}set command(e){this.#B=e}#g=(nq(this,$),nq(this,N,"slash_command"));get type(){return this.#g}set type(e){this.#g=e}#W=(nq(this,L),nq(this,D,void 0));get contextUserProfile(){return this.#W}set contextUserProfile(e){this.#W=e}#q=(nq(this,H),nq(this,R,"User"));get contextUserName(){return this.#q}set contextUserName(e){this.#q=e}#J=(nq(this,B),nq(this,V,void 0));get contextUserAvatar(){return this.#J}set contextUserAvatar(e){this.#J=e}#Z=(nq(this,F),nq(this,U,void 0));get contextUserRoleColor(){return this.#Z}set contextUserRoleColor(e){this.#Z=e}#Y=(nq(this,W),nq(this,q,!1));get contextUserBot(){return this.#Y}set contextUserBot(e){this.#Y=e}#Q=(nq(this,J),nq(this,Z,!1));get contextUserBotVerified(){return this.#Q}set contextUserBotVerified(e){this.#Q=e}#X=(nq(this,Q),nq(this,X,!1));get contextCommandReply(){return this.#X}set contextCommandReply(e){this.#X=e}#G=(nq(this,G),nq(this,K,!1));get contextAttachmentReply(){return this.#G}set contextAttachmentReply(e){this.#G=e}#K=(nq(this,ee),nq(this,et,void 0));get contextMessageReply(){return this.#K}set contextMessageReply(e){this.#K=e}#ee=(nq(this,en),nq(this,ei,!1));get contextMessageDeleted(){return this.#ee}set contextMessageDeleted(e){this.#ee=e}#et=(nq(this,er),nq(this,eo,!1));get contextUserOfficialApplication(){return this.#et}set contextUserOfficialApplication(e){this.#et=e}#en=(nq(this,es),nq(this,ea,!1));get contextUserServer(){return this.#en}set contextUserServer(e){this.#en=e}#h=(nq(this,el),nq(this,ec,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}#l=(nq(this,eh),nq(this,eu,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}validCommandTypes=(nq(this,ed),new Set(["user_command","message_command","slash_command"]));checkType(){if(this.type){if("string"!=typeof this.type)throw TypeError("DiscordCommand `type` prop must be a string.");if(!this.validCommandTypes.has(this.type))throw RangeError("DiscordCommand `type` prop must be one of: 'uer_command', 'message_command' or 'slash_command'")}}resolveAvatar(e){return tk[e]??e??tk.default}render(){this.checkType();let e={author:this.author,bot:!1,verified:!1,server:!1,roleColor:this.roleColor},t=Reflect.get(t_,this.profile)??{},n={...e,...t,avatar:this.resolveAvatar(t.avatar??this.avatar)},i={author:this.contextUserName,bot:this.contextUserBot,verified:this.contextUserBotVerified,server:!1,roleColor:this.contextUserRoleColor},r=Reflect.get(t_,this.contextUserProfile)??{},o={...i,...r,avatar:this.resolveAvatar(r.avatar??this.contextUserAvatar)},s=this.contextMessageDeleted?Y`<em class="discord-message-deleted">Original message was deleted</em>`:this.contextMessageReply;return Y`
			${eK(this.compactMode,()=>Y`<div class="discord-reply-badge">${(function(e={}){return Y`<svg ${e7(e)} class="discord-command-icon" aria-hidden="false" width="6" height="10" viewBox="0 0 6 10" fill="none">
		${nR}
	</svg>`})()}</div>`,()=>Y`<img class="discord-replied-message-avatar" src="${eH(n.avatar)}" alt="${eH(n.author)}" />`)}
			<span class="discord-replied-message-username" style=${na({color:n.roleColor??""})}>${n.author}</span>
			<span> used </span>
			${eK("slash_command"===this.type,()=>Y`<div class="discord-replied-message-content discord-slash-command-name">
						${(function(e={}){return Y`<svg ${e7(e)} class="discord-command-icon-name" aria-hidden="false" width="10" height="10" viewBox="0 0 24 24" fill="none">
		${nB}
	</svg>`})()}<span>${this.command}</span>
					</div>`)}
			${eK("user_command"===this.type,()=>Y`<div class="discord-replied-message-content discord-context-command-name"><span>${this.command}</span></div>
						${nF({class:"discord-arrow-right-icon"})}
						<div class="discord-context-user">
							${eK(!this.compactMode,()=>Y`<img
										class="discord-replied-message-avatar"
										src="${eH(o.avatar)}"
										alt="${eH(o.author)}"
									/>`)}
							<span class="discord-replied-message-username" style=${na({color:o.roleColor??""})}
								>${o.author}</span
							>
						</div>`)}
			${eK("message_command"===this.type,()=>Y`<div class="discord-replied-message-content discord-context-command-name"><span>${this.command}</span></div>
						${nF({class:"discord-arrow-right-icon"})}
						${eK(!this.contextMessageDeleted,()=>Y`<div class="discord-context-user">
									${eK(!this.compactMode,()=>eK(!this.contextUserOfficialApplication,()=>Y`<img
													class="discord-replied-message-avatar"
													src="${eH(o.avatar)}"
													alt="${eH(o.author)}"
												/>`,()=>Y`<img
													class="discord-replied-message-avatar"
													src="${eH(tk.blue)}"
													alt="OFFICIALAPPLICATION"
												/>`))}
									${eK(o.bot,()=>Y`<span class="discord-application-tag">${o.verified?nt():""}App</span>`,()=>eK(this.contextUserServer,()=>Y`<span class="discord-application-tag">SERVER</span>`,()=>eK(this.contextUserOfficialApplication,()=>Y`<span class="discord-application-tag">${nt()}OFFICIAL</span>`)))}
									<span class="discord-replied-message-username" style=${na({color:o.roleColor??""})}
										>${o.author}</span
									><span></span>
								</div>`,()=>eK(this.contextMessageDeleted,()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="16" height="16" viewBox="0 0 24 24" fill="none">${nU}</svg>`})({class:"discord-message-margintop",style:"margin-right: 3px;"})))}
						<div class="discord-replied-message-content discord-message-margintop">${s}</div>
						${eK(this.contextCommandReply&&!this.contextMessageDeleted,()=>n$({class:"discord-replied-message-content-icon discord-message-margintop"}),()=>eK(this.contextAttachmentReply,()=>nP({class:"discord-replied-message-content-icon discord-message-margintop"})))} `)}
		`}static{nq(t,z)}},t})();var nZ=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nY=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nQ=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-custom-emoji")],l=[],h=em,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex({attribute:!1})],o=[ex({type:Boolean,attribute:"embed-emoji"})],s=[ex({type:Boolean,attribute:"jumbo"})],nZ(this,null,n,{kind:"accessor",name:"name",static:!1,private:!1,access:{has:e=>"name"in e,get:e=>e.name,set:(e,t)=>{e.name=t}},metadata:c},u,d),nZ(this,null,i,{kind:"accessor",name:"url",static:!1,private:!1,access:{has:e=>"url"in e,get:e=>e.url,set:(e,t)=>{e.url=t}},metadata:c},f,p),nZ(this,null,r,{kind:"accessor",name:"customEmojisMap",static:!1,private:!1,access:{has:e=>"customEmojisMap"in e,get:e=>e.customEmojisMap,set:(e,t)=>{e.customEmojisMap=t}},metadata:c},m,g),nZ(this,null,o,{kind:"accessor",name:"embedEmoji",static:!1,private:!1,access:{has:e=>"embedEmoji"in e,get:e=>e.embedEmoji,set:(e,t)=>{e.embedEmoji=t}},metadata:c},v,b),nZ(this,null,s,{kind:"accessor",name:"jumbo",static:!1,private:!1,access:{has:e=>"jumbo"in e,get:e=>e.jumbo,set:(e,t)=>{e.jumbo=t}},metadata:c},y,x),nZ(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		.discord-custom-emoji {
			display: inline-block;
			cursor: pointer;
		}

		.discord-custom-emoji .discord-custom-emoji-image {
			object-fit: contain;
			width: 1.375rem;
			height: 1.375rem;
			vertical-align: bottom;
		}

		.discord-custom-emoji .discord-custom-jumbo-emoji-image {
			width: 3rem;
			height: 3rem;
			min-height: 3rem;
		}

		.discord-embed-custom-emoji {
			display: inline-block;
		}

		.discord-embed-custom-emoji .discord-embed-custom-emoji-image {
			width: 18px;
			height: 18px;
			vertical-align: bottom;
		}
	`;#v=nY(this,u,void 0);get name(){return this.#v}set name(e){this.#v=e}#P=(nY(this,d),nY(this,f,void 0));get url(){return this.#P}set url(e){this.#P=e}#ei=(nY(this,p),nY(this,m,{}));get customEmojisMap(){return this.#ei}set customEmojisMap(e){this.#ei=e}#er=(nY(this,g),nY(this,v,void 0));get embedEmoji(){return this.#er}set embedEmoji(e){this.#er=e}#eo=(nY(this,b),nY(this,y,void 0));get jumbo(){return this.#eo}set jumbo(e){this.#eo=e}willUpdate(){if(!this.url&&this.name){let e=nv(this.name)??this.customEmojisMap[this.name];e&&(this.url??=e.url??"",this.embedEmoji??=e.embedEmoji??!1)}}render(){let e=`:${this.name}:`;return Y`<span
			class=${eD({"discord-embed-custom-emoji":this.embedEmoji,"discord-custom-emoji":!this.embedEmoji})}
			><img
				aria-label=${e}
				src=${eH(this.url)}
				alt=${e}
				draggable="false"
				class=${eD({"discord-embed-custom-emoji-image":this.embedEmoji,"discord-custom-emoji-image":!this.embedEmoji,"discord-custom-jumbo-emoji-image":this.jumbo})}
		/></span> `}constructor(){super(...arguments),nY(this,x)}static{nY(t,l)}},t})();var nX=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},nG=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let nK=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p,m=[ev("discord-embed")],g=[],v=em,b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[],D=[],H=[],R=[],B=[];return class extends v{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(v[Symbol.metadata]??null):void 0;n=[ex()],i=[ex({attribute:"author-name"})],r=[ex({attribute:"author-image"})],o=[ex({attribute:"author-url"})],s=[ex({attribute:"embed-title"})],a=[ex({attribute:!1})],l=[ex()],h=[ex()],u=[ex()],d=[ex()],f=[ex()],p=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],nX(this,null,n,{kind:"accessor",name:"color",static:!1,private:!1,access:{has:e=>"color"in e,get:e=>e.color,set:(e,t)=>{e.color=t}},metadata:c},b,y),nX(this,null,i,{kind:"accessor",name:"authorName",static:!1,private:!1,access:{has:e=>"authorName"in e,get:e=>e.authorName,set:(e,t)=>{e.authorName=t}},metadata:c},x,w),nX(this,null,r,{kind:"accessor",name:"authorImage",static:!1,private:!1,access:{has:e=>"authorImage"in e,get:e=>e.authorImage,set:(e,t)=>{e.authorImage=t}},metadata:c},k,_),nX(this,null,o,{kind:"accessor",name:"authorUrl",static:!1,private:!1,access:{has:e=>"authorUrl"in e,get:e=>e.authorUrl,set:(e,t)=>{e.authorUrl=t}},metadata:c},z,M),nX(this,null,s,{kind:"accessor",name:"embedTitle",static:!1,private:!1,access:{has:e=>"embedTitle"in e,get:e=>e.embedTitle,set:(e,t)=>{e.embedTitle=t}},metadata:c},S,C),nX(this,null,a,{kind:"accessor",name:"embedEmojisMap",static:!1,private:!1,access:{has:e=>"embedEmojisMap"in e,get:e=>e.embedEmojisMap,set:(e,t)=>{e.embedEmojisMap=t}},metadata:c},T,E),nX(this,null,l,{kind:"accessor",name:"url",static:!1,private:!1,access:{has:e=>"url"in e,get:e=>e.url,set:(e,t)=>{e.url=t}},metadata:c},A,O),nX(this,null,h,{kind:"accessor",name:"thumbnail",static:!1,private:!1,access:{has:e=>"thumbnail"in e,get:e=>e.thumbnail,set:(e,t)=>{e.thumbnail=t}},metadata:c},j,P),nX(this,null,u,{kind:"accessor",name:"image",static:!1,private:!1,access:{has:e=>"image"in e,get:e=>e.image,set:(e,t)=>{e.image=t}},metadata:c},I,$),nX(this,null,d,{kind:"accessor",name:"video",static:!1,private:!1,access:{has:e=>"video"in e,get:e=>e.video,set:(e,t)=>{e.video=t}},metadata:c},N,L),nX(this,null,f,{kind:"accessor",name:"provider",static:!1,private:!1,access:{has:e=>"provider"in e,get:e=>e.provider,set:(e,t)=>{e.provider=t}},metadata:c},D,H),nX(this,null,p,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},R,B),nX(null,e={value:t},m,{kind:"class",name:t.name,metadata:c},null,g),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #dcddde;
			display: flex;
			font-size: 13px;
			line-height: 150%;
			margin-bottom: 8px;
			margin-top: 8px;
		}

		:host([light-theme]) {
			color: #2e3338;
		}

		:host .discord-left-border {
			background-color: #202225;
			border-radius: 4px 0 0 4px;
			flex-shrink: 0;
			width: 4px;
		}

		:host([light-theme]) .discord-left-border {
			background-color: #e3e5e8;
		}

		:host .discord-embed-root {
			display: grid;
			grid-auto-flow: row;
			grid-row-gap: 0.25rem;
			min-height: 0;
			min-width: 0;
			text-indent: 0;
		}

		:host .discord-embed-wrapper {
			background-color: #2f3136;
			max-width: 520px;
			border: 1px solid rgba(46, 48, 54, 0.6);
			border-radius: 0 4px 4px 0;
			justify-self: start;
			align-self: start;
			display: grid;
			box-sizing: border-box;
		}

		:host([light-theme]) .discord-embed-wrapper {
			background-color: rgb(242, 243, 245);
			border-color: rgba(205, 205, 205, 0.3);
		}

		:host .discord-embed-wrapper .discord-embed-grid {
			display: inline-grid;
			grid-template-columns: auto -webkit-min-content;
			grid-template-columns: auto min-content;
			grid-template-columns: auto;
			grid-template-rows: auto;
			padding: 0.5rem 1rem 1rem 0.75rem;
		}

		:host .discord-embed-thumbnail {
			border-radius: 4px;
			flex-shrink: 0;
			grid-column: 2/2;
			grid-row: 1/8;
			justify-self: end;
			margin-left: 16px;
			margin-top: 8px;
			max-height: 80px;
			max-width: 80px;
			object-fit: contain;
			object-position: top center;
		}

		:host .discord-embed-author {
			-webkit-box-align: center;
			align-items: center;
			color: #fff;
			font-size: 14px;
			display: flex;
			font-weight: 600;
			grid-column: 1 / 1;
			margin-top: 8px;
			min-width: 0;
		}

		:host([light-theme]) .discord-embed-author {
			color: #060607;
		}

		:host .discord-embed-author a {
			color: #fff;
			font-weight: 600;
			text-decoration: none;
		}

		:host .discord-embed-author a:hover {
			text-decoration: underline;
		}

		:host([light-theme]) .discord-embed-author a {
			color: #060607;
		}

		:host .discord-embed-author .discord-author-image {
			border-radius: 50%;
			height: 24px;
			margin-right: 8px;
			width: 24px;
		}

		:host .discord-embed-author-block,
		:host .discord-embed-author-block > span {
			max-width: 95%;
		}

		:host .discord-embed-provider {
			font-size: 0.75rem;
			line-height: 1rem;
			font-weight: 400;
			grid-column: 1/1;
			margin-top: 8px;
			unicode-bidi: plaintext;
			text-align: left;
		}

		:host([light-theme]) .discord-embed-provider {
			color: #4f545c;
		}

		:host .discord-embed-title {
			-webkit-box-align: center;
			align-items: center;
			color: #fff;
			display: inline-block;
			font-size: 1rem;
			font-weight: 600;
			grid-column: 1 / 1;
			margin-top: 8px;
			min-width: 0;
		}

		:host([light-theme]) .discord-embed-title {
			color: #060607;
		}

		:host .discord-embed-title a {
			color: #00aff4;
			font-weight: 600;
			text-decoration: none;
		}

		:host .discord-embed-title a:hover {
			text-decoration: underline;
		}

		:host .discord-embed-image {
			border-radius: 4px;
			max-width: 300px;
			max-height: 300px;
		}

		:host .discord-embed-media {
			border-radius: 4px;
			contain: paint;
			display: block;
			grid-column: 1/1;
			margin-top: 16px;
		}

		:host .discord-embed-media.discord-embed-media-video {
			height: 225px;
		}

		:host .discord-embed.media .discord-embed-image {
			overflow: hidden;
			position: relative;
			user-select: text;
		}

		:host .discord-embed-media .discord-embed-video {
			-webkit-box-align: center;
			-webkit-box-pack: center;
			align-items: center;
			border-radius: 0;
			cursor: pointer;
			display: flex;
			height: 100%;
			justify-content: center;
			max-height: 100%;
			width: 100%;

			width: 400px;
			height: 225px;
			left: 0px;
			top: 0px;
		}

		.discord-embed-custom-emoji {
			display: inline-block;
		}

		.discord-embed-custom-emoji .discord-embed-custom-emoji-image {
			width: 18px;
			height: 18px;
			vertical-align: bottom;
		}

		slot[name='footer']::slotted(*) {
			grid-column: 1/3;
			grid-row: auto/auto;
		}
	`;#es=nG(this,b,void 0);get color(){return this.#es}set color(e){this.#es=e}#ea=(nG(this,y),nG(this,x,void 0));get authorName(){return this.#ea}set authorName(e){this.#ea=e}#el=(nG(this,w),nG(this,k,void 0));get authorImage(){return this.#el}set authorImage(e){this.#el=e}#ec=(nG(this,_),nG(this,z,void 0));get authorUrl(){return this.#ec}set authorUrl(e){this.#ec=e}#eh=(nG(this,M),nG(this,S,void 0));get embedTitle(){return this.#eh}set embedTitle(e){this.#eh=e}#eu=(nG(this,C),nG(this,T,{}));get embedEmojisMap(){return this.#eu}set embedEmojisMap(e){this.#eu=e}#P=(nG(this,E),nG(this,A,void 0));get url(){return this.#P}set url(e){this.#P=e}#ed=(nG(this,O),nG(this,j,void 0));get thumbnail(){return this.#ed}set thumbnail(e){this.#ed=e}#ef=(nG(this,P),nG(this,I,void 0));get image(){return this.#ef}set image(e){this.#ef=e}#ep=(nG(this,$),nG(this,N,void 0));get video(){return this.#ep}set video(e){this.#ep=e}#em=(nG(this,L),nG(this,D,void 0));get provider(){return this.#em}set provider(e){this.#em=e}#l=(nG(this,H),nG(this,R,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){let e=this.parseTitle(this.authorName),t=this.parseTitle(this.embedTitle);return Y`<div style=${na({"background-color":this.color})} class="discord-left-border"></div>
			<div class="discord-embed-root">
				<div class="discord-embed-wrapper">
					<div class="discord-embed-grid">
						${eK(this.provider,()=>Y`<div class="discord-embed-provider">${this.provider}</div>`)}
						${eK(e,()=>Y`<div class="discord-embed-author">
									${eK(this.authorImage,()=>Y`<img src=${eH(this.authorImage)} alt="" class="discord-author-image" />`)}
									${eK(this.authorUrl,()=>Y`<a
												href=${eH(this.authorUrl)}
												target="_blank"
												rel="noopener noreferrer"
												class="discord-embed-author-block"
											>
												<span class="discord-embed-author-block">${e}</span>
											</a>`,()=>Y`<span class="discord-embed-author-block">${e}</span>`)}
								</div>`)}
						${eK(t,()=>Y`<div class="discord-embed-title">
									${this.url?Y`<a href="${this.url}" target="_blank" rel="noopener noreferrer"> ${t} </a>`:Y`${t}`}
								</div>`)}
						<slot name="description"></slot>
						<slot name="fields"></slot>
						${eK(this.image||this.video,()=>Y`<div class=${eD({"discord-embed-media":!0,"discord-embed-media-video":!!this.video})}>
									${this.renderMedia()}
								</div>`)}
						${eK(this.thumbnail,()=>Y`<img src=${eH(this.thumbnail)} alt="" class="discord-embed-thumbnail" />`)}
						<slot name="footer"></slot>
					</div>
				</div>
			</div>`}renderMedia(){return this.video?Y`
				<video
					controls
					muted
					preload="none"
					poster=${eH(this.image)}
					src=${eH(this.video)}
					height="225"
					width="400"
					class="discord-embed-video"
				>
					<img src=${eH(this.image)} alt="Discord embed media" class="discord-embed-image" />
				</video>
			`:this.image?Y`<img src=${eH(this.image)} alt="Discord embed media" class="discord-embed-image" />`:null}parseTitle(e){if(!e)return null;let t=[],n="";for(let i of e.split("\n")){for(let e of i.split(" ")){let i=nv(e)??this.embedEmojisMap[e]??{};i.name?t.push(Y`<discord-custom-emoji name=${i.name} url=${eH(i.url)} embed-emoji></discord-custom-emoji>`):n+=`${e} `," "===n&&t.push(Y`<br />`)}t.push(n),n=""}return t.map(e=>"string"==typeof e?Y`<span>${e}</span>`:e)}constructor(){super(...arguments),nG(this,B)}static{nG(t,g)}},t})();var n0=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},n1=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let n3=(()=>{let e,t,n=[ev("discord-embed-description")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;n0(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host {
			font-size: 0.875rem;
			font-weight: 400;
			grid-column: 1/1;
			line-height: 1.125rem;
			margin-top: 8px;
			min-width: 0;
		}
	`;render(){return Y`<slot></slot>`}static{n1(t,i)}},t})();var n8=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},n4=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let n5=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-embed-field")],l=[],h=em,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[ex({reflect:!0,attribute:"field-title"})],i=[ex({attribute:!1})],r=[ex({type:Boolean,reflect:!0,attribute:"inline"})],o=[ex({type:Number,reflect:!0,attribute:"inline-index"})],s=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],n8(this,null,n,{kind:"accessor",name:"fieldTitle",static:!1,private:!1,access:{has:e=>"fieldTitle"in e,get:e=>e.fieldTitle,set:(e,t)=>{e.fieldTitle=t}},metadata:c},u,d),n8(this,null,i,{kind:"accessor",name:"embedFieldEmojisMap",static:!1,private:!1,access:{has:e=>"embedFieldEmojisMap"in e,get:e=>e.embedFieldEmojisMap,set:(e,t)=>{e.embedFieldEmojisMap=t}},metadata:c},f,p),n8(this,null,r,{kind:"accessor",name:"inline",static:!1,private:!1,access:{has:e=>"inline"in e,get:e=>e.inline,set:(e,t)=>{e.inline=t}},metadata:c},m,g),n8(this,null,o,{kind:"accessor",name:"inlineIndex",static:!1,private:!1,access:{has:e=>"inlineIndex"in e,get:e=>e.inlineIndex,set:(e,t)=>{e.inlineIndex=t}},metadata:c},v,b),n8(this,null,s,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},y,x),n8(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			font-size: 0.875rem;
			line-height: 1.125rem;
			min-width: 0;
			font-weight: 400;
			grid-column: 1/13;
			word-break: break-word;
		}

		:host .discord-field-title {
			color: #ffffff;
			font-weight: 600;
			font-size: 0.875rem;
			line-height: 1.125rem;
			min-width: 0;
			margin-bottom: 2px;
		}

		:host .discord-inline-field {
			flex-grow: 1;
			flex-basis: auto;
			min-width: 150px;
		}

		:host([light-theme]) .discord-field-title {
			color: #313338;
		}
	`;#eg=n4(this,u,void 0);get fieldTitle(){return this.#eg}set fieldTitle(e){this.#eg=e}#ev=(n4(this,d),n4(this,f,{}));get embedFieldEmojisMap(){return this.#ev}set embedFieldEmojisMap(e){this.#ev=e}#eb=(n4(this,p),n4(this,m,!1));get inline(){return this.#eb}set inline(e){this.#eb=e}#ey=(n4(this,g),n4(this,v,void 0));get inlineIndex(){return this.#ey}set inlineIndex(e){this.#ey=e}#l=(n4(this,b),n4(this,y,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}validInlineIndices=(n4(this,x),new Set([1,2,3]));checkInlineIndex(){if(this.inlineIndex){let e=Number(this.inlineIndex);if(!Number.isNaN(e)&&!this.validInlineIndices.has(e))throw RangeError("DiscordEmbedField `inlineIndex` prop must be one of: 1, 2, or 3")}}render(){this.checkInlineIndex();let e=this.parseTitle(this.fieldTitle),t=eK(e,()=>Y`<div class="discord-field-title">${[...e]}</div>`);return Y`${t}<slot></slot>`}parseTitle(e){if(!e)return null;let t=[],n="";for(let i of e.split("\n")){for(let e of i.split(" ")){let i=nv(e)??this.embedFieldEmojisMap[e]??{};i.name?t.push(Y`<discord-custom-emoji name=${i.name} url=${eH(i.url)} embed-emoji></discord-custom-emoji>`):n+=`${e} `," "===n&&t.push(Y`<br />`)}t.push(n),n=""}return t.map(e=>"string"==typeof e?Y`<span>${e}</span>`:e)}static{n4(t,l)}},t})();var n2=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},n7=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let n6=(()=>{let e,t,n=[ev("discord-embed-fields")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;n2(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host {
			display: grid;
			grid-column: 1/1;
			margin-top: 8px;
			grid-gap: 8px;
		}

		::slotted([inline-index='1']) {
			grid-column: 1/5 !important;
		}

		::slotted([inline-index='2']) {
			grid-column: 5/9 !important;
		}

		::slotted([inline-index='3']) {
			grid-column: 9/13 !important;
		}
	`;render(){return Y`<slot></slot>`}static{n7(t,i)}},t})();var n9=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ie=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let it=(()=>{let e,t,n,i,r,o,s=[ev("discord-embed-footer")],a=[],l=em,h=[],u=[],d=[],f=[],p=[],m=[],g=[],v=[];return class extends l{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;n=[ex({attribute:"footer-image"})],i=[ex({attribute:"footer-image-alt"})],r=[ex({type:String,reflect:!0,converter:e=>np(e),attribute:!0})],o=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],n9(this,null,n,{kind:"accessor",name:"footerImage",static:!1,private:!1,access:{has:e=>"footerImage"in e,get:e=>e.footerImage,set:(e,t)=>{e.footerImage=t}},metadata:c},h,u),n9(this,null,i,{kind:"accessor",name:"footerImageAlt",static:!1,private:!1,access:{has:e=>"footerImageAlt"in e,get:e=>e.footerImageAlt,set:(e,t)=>{e.footerImageAlt=t}},metadata:c},d,f),n9(this,null,r,{kind:"accessor",name:"timestamp",static:!1,private:!1,access:{has:e=>"timestamp"in e,get:e=>e.timestamp,set:(e,t)=>{e.timestamp=t}},metadata:c},p,m),n9(this,null,o,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},g,v),n9(null,e={value:t},s,{kind:"class",name:t.name,metadata:c},null,a),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			-webkit-box-align: center;
			align-items: center;
			display: flex;
			font-size: 12px;
			line-height: 16px;
			font-weight: 500;
			margin-top: 8px;
		}

		:host([light-theme]) {
			color: #747f8d;
		}

		:host .discord-footer-image {
			border-radius: 50%;
			flex-shrink: 0;
			height: 20px;
			margin-right: 8px;
			width: 20px;
		}

		:host .discord-footer-separator {
			color: #dcddde;
			font-weight: 500;
			display: inline-block;
			margin: 0 4px;
		}

		:host([light-theme]) .discord-footer-separator {
			color: #5c5e66;
		}
	`;#ex=ie(this,h,void 0);get footerImage(){return this.#ex}set footerImage(e){this.#ex=e}#ew=(ie(this,u),ie(this,d,void 0));get footerImageAlt(){return this.#ew}set footerImageAlt(e){this.#ew=e}#ek=(ie(this,f),ie(this,p,void 0));get timestamp(){return this.#ek}set timestamp(e){this.#ek=e}#l=(ie(this,m),ie(this,g,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}updateTimestamp(e){e&&!Number.isNaN(new Date(e).getTime())&&(this.timestamp=np(e))}render(){return this.updateTimestamp(this.timestamp),Y`${eK(this.footerImage,()=>Y`<img src=${eH(this.footerImage)} alt=${eH(this.footerImageAlt)} class="discord-footer-image" />`)}
			<slot></slot>
			${eK(this.timestamp,()=>Y`<span class="discord-footer-separator">&bull;</span>`)}
			${eK(this.timestamp,()=>` ${this.timestamp}`,()=>null)}`}constructor(){super(...arguments),ie(this,v)}static{ie(t,a)}},t})(),ii=Q`
	<path
	fill="#939bf9"
	d="m72 29.3v60.3c0 2.24 0 3.36-.44 4.22-.38.74-1 1.36-1.74 1.74-.86.44-1.98.44-4.22.44h-59.2c-2.24 0-3.36 0-4.22-.44-.74-.38-1.36-1-1.74-1.74-.44-.86-.44-1.98-.44-4.22v-83.2c0-2.24 0-3.36.44-4.22.38-.74 1-1.36 1.74-1.74.86-.44 1.98-.44 4.22-.44h36.3c1.96 0 2.94 0 3.86.22.5.12.98.28 1.44.5v16.88c0 2.24 0 3.36.44 4.22.38.74 1 1.36 1.74 1.74.86.44 1.98.44 4.22.44h16.88c.22.46.38.94.5 1.44.22.92.22 1.9.22 3.86z" fill="#d3d6fd"/><path d="m68.26 20.26c1.38 1.38 2.06 2.06 2.56 2.88.18.28.32.56.46.86h-16.88c-2.24 0-3.36 0-4.22-.44-.74-.38-1.36-1-1.74-1.74-.44-.86-.44-1.98-.44-4.22v-16.880029c.3.14.58.28.86.459999.82.5 1.5 1.18 2.88 2.56z" />
`;var ir=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},io=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let is=(()=>{let e,t,n,i,r,o,s,a,l,h,u=[ev("discord-file-attachment")],d=[],f=em,p=[],m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[];return class extends f{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(f[Symbol.metadata]??null):void 0;n=[ex()],i=[ex({type:Number})],r=[ex({attribute:"bytes-unit"})],o=[ex()],s=[ex()],a=[ex()],l=[ex()],h=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],ir(this,null,n,{kind:"accessor",name:"name",static:!1,private:!1,access:{has:e=>"name"in e,get:e=>e.name,set:(e,t)=>{e.name=t}},metadata:c},p,m),ir(this,null,i,{kind:"accessor",name:"bytes",static:!1,private:!1,access:{has:e=>"bytes"in e,get:e=>e.bytes,set:(e,t)=>{e.bytes=t}},metadata:c},g,v),ir(this,null,r,{kind:"accessor",name:"bytesUnit",static:!1,private:!1,access:{has:e=>"bytesUnit"in e,get:e=>e.bytesUnit,set:(e,t)=>{e.bytesUnit=t}},metadata:c},b,y),ir(this,null,o,{kind:"accessor",name:"href",static:!1,private:!1,access:{has:e=>"href"in e,get:e=>e.href,set:(e,t)=>{e.href=t}},metadata:c},x,w),ir(this,null,s,{kind:"accessor",name:"rel",static:!1,private:!1,access:{has:e=>"rel"in e,get:e=>e.rel,set:(e,t)=>{e.rel=t}},metadata:c},k,_),ir(this,null,a,{kind:"accessor",name:"target",static:!1,private:!1,access:{has:e=>"target"in e,get:e=>e.target,set:(e,t)=>{e.target=t}},metadata:c},z,M),ir(this,null,l,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},S,C),ir(this,null,h,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},T,E),ir(null,e={value:t},u,{kind:"class",name:t.name,metadata:c},null,d),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			display: grid;
			height: -moz-fit-content;
			height: fit-content;
			grid-auto-flow: row;
			grid-row-gap: 0.25rem;
			grid-template-columns: repeat(auto-fill, minmax(100%, 1fr));
			text-indent: 0;
			min-height: 0;
			min-width: 0;
			padding-top: 0.125rem;
			padding-bottom: 0.125rem;
			position: relative;
		}

		:host > * {
			justify-self: start;
			align-self: start;
		}

		.discord-file-attachment-non-visual-media-item-container:hover .discord-button-download-attachment {
			display: block !important;
		}

		.discord-button-download-attachment {
			display: none;
			position: absolute;
			top: -8px;
			right: -8px;
			border-radius: 5px;
			outline: color-mix(in oklab, hsl(220 calc(1 * 6.5%) 18% / 1) 100%, black 0%);
			background-color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%);
		}

		.discord-link-download-attachment {
			color: color-mix(in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%);
			display: flex;
		}

		.discord-icon-download {
			padding: 6px;
		}

		.discord-file-attachment-non-visual-media-item-container {
			margin-top: 8px;
			max-width: 100%;
			display: flex;
			flex-direction: column;
			position: relative;
		}

		.discord-file-attachment-non-visual-media-item {
			width: -moz-fit-content;
			width: fit-content;
			max-width: 100%;
		}

		.discord-file-attachment-mosaic-item-media {
			position: relative;
			max-height: inherit;
			border-radius: 2px;
			width: 100%;
			align-items: center;
			display: flex;
			flex-flow: row nowrap;
			max-width: 100%;
			height: 100%;
		}

		.discord-file-attachment-mosaic-style {
			padding: 16px;
			border-radius: 8px;
			width: 432px;
			max-width: 100%;
			flex: auto;
			border-color: #202020;
			background-color: #282828;

			align-items: center;
			flex-direction: row;
			display: flex;
			box-sizing: border-box;
			letter-spacing: 0;
			border: 1px solid transparent;
		}

		.discord-file-attachment-light-theme.discord-file-attachment-mosaic-style {
			border-color: #f3f3f3;
			background-color: #f9f9f9;
		}

		.discord-file-attachment-icon {
			width: 30px;
			height: 40px;
			margin-right: 8px;
			flex-shrink: 0;
		}

		.discord-file-attachment-inner {
			flex: 1;
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
		}

		.discord-file-attachment-filename-link-wrapper {
			color: #00aff4;
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
		}

		.discord-file-attachment-metadata {
			line-height: 16px;
			font-size: 12px;
			font-weight: 400;
			color: hsl(223 calc(1 * 5.8%) 52.9% / 1);
			margin-right: 8px;
		}
	`;#v=io(this,p,void 0);get name(){return this.#v}set name(e){this.#v=e}#b=(io(this,m),io(this,g,void 0));get bytes(){return this.#b}set bytes(e){this.#b=e}#y=(io(this,v),io(this,b,void 0));get bytesUnit(){return this.#y}set bytesUnit(e){this.#y=e}#f=(io(this,y),io(this,x,void 0));get href(){return this.#f}set href(e){this.#f=e}#p=(io(this,w),io(this,k,void 0));get rel(){return this.#p}set rel(e){this.#p=e}#m=(io(this,_),io(this,z,void 0));get target(){return this.#m}set target(e){this.#m=e}#g=(io(this,M),io(this,S,void 0));get type(){return this.#g}set type(e){this.#g=e}#l=(io(this,C),io(this,T,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`<div class="discord-file-attachment-non-visual-media-item-container">
			<div class="discord-file-attachment-non-visual-media-item">
				<div class="discord-file-attachment-mosaic-item-media">
					<div class=${eD({"discord-file-attachment-mosaic-style":!0,"discord-file-attachment-light-theme":this.lightTheme})}>
						${function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" fill="none" width="72" height="96" viewBox="0 0 72 96">${ii}</svg>`}({class:"discord-file-attachment-icon",alt:"Attachment file type: unknown",title:"unknown"})}
						<div class="discord-file-attachment-inner">
							<div class="discord-file-attachment-filename-link-wrapper">
								<discord-link
									href=${eH(this.href)}
									rel=${eH(this.rel)}
									target=${eH(this.target)}
									type=${eH(this.type)}
								>
									${this.name}
								</discord-link>
							</div>
							<div class="discord-file-attachment-metadata">
								${this.bytes}${eK(this.bytesUnit,()=>Y` ${this.bytesUnit}`,()=>null)}
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="discord-button-download-attachment">
				<a
					class="discord-link-download-attachment"
					aria-label="Download"
					href="${eH(this.href)}"
					rel="noreferrer noopener"
					target="_blank"
					role="button"
					tabindex="0"
				>
					${tZ()}
				</a>
			</div>
		</div>`}constructor(){super(...arguments),io(this,E)}static{io(t,d)}},t})(),ia=(e,t,n)=>{for(let n of t)if(n[0]===e)return(0,n[1])();return n?.()};var il=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ic=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let ih=(()=>{let e,t,n=[ev("discord-header")],i=[],r=em,o=[],s=[];return class extends r{static{t=this}static{let a="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;il(this,null,[ex({type:Number,reflect:!0})],{kind:"accessor",name:"level",static:!1,private:!1,access:{has:e=>"level"in e,get:e=>e.level,set:(e,t)=>{e.level=t}},metadata:a},o,s),il(null,e={value:t},n,{kind:"class",name:t.name,metadata:a},null,i),t=e.value,a&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})}static styles=c`
		:host > * {
			margin: 16px 0 8px;
			font-weight: 700;
			line-height: 1.375em;
		}

		:host([level='1']) > h1 {
			font-size: 1.5rem;
		}

		:host([level='2']) > h2 {
			font-size: 1.25rem;
		}

		:host([level='3']) > h3 {
			font-size: 1rem;
		}

		:host([level='1']):first-child() > h1,
		:host([level='2']):first-child() > h2 {
			margin-top: 8px;
		}

		:host([level='3']):first-child() > h3 {
			margin-top: 4px;
		}
	`;#e_=ic(this,o,1);get level(){return this.#e_}set level(e){this.#e_=e}ensureLevelIsNumber(){this.level&&!Number.isNaN(this.level)&&(this.level=Number(this.level))}checkLevel(){if(this.level<1||this.level>3)throw RangeError("The level property must be a number between 1 and 3 (inclusive)")}render(){return this.ensureLevelIsNumber(),this.checkLevel(),ia(this.level,[[1,()=>Y`<h1><slot></slot></h1>`],[2,()=>Y`<h2><slot></slot></h2>`],[3,()=>Y`<h3><slot></slot></h3>`]],()=>Y`<slot></slot>`)}constructor(){super(...arguments),ic(this,s)}static{ic(t,i)}},t})();var iu=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},id=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let ip=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-image-attachment")],l=[],h=em,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[ex({reflect:!0,attribute:"url"})],i=[ex({type:Number,reflect:!0,attribute:"height"})],r=[ex({type:Number,reflect:!0,attribute:"width"})],o=[ex({reflect:!0,attribute:"alt"})],s=[ex({type:Boolean,attribute:"custom-image-element"})],iu(this,null,n,{kind:"accessor",name:"url",static:!1,private:!1,access:{has:e=>"url"in e,get:e=>e.url,set:(e,t)=>{e.url=t}},metadata:c},u,d),iu(this,null,i,{kind:"accessor",name:"height",static:!1,private:!1,access:{has:e=>"height"in e,get:e=>e.height,set:(e,t)=>{e.height=t}},metadata:c},f,p),iu(this,null,r,{kind:"accessor",name:"width",static:!1,private:!1,access:{has:e=>"width"in e,get:e=>e.width,set:(e,t)=>{e.width=t}},metadata:c},m,g),iu(this,null,o,{kind:"accessor",name:"alt",static:!1,private:!1,access:{has:e=>"alt"in e,get:e=>e.alt,set:(e,t)=>{e.alt=t}},metadata:c},v,b),iu(this,null,s,{kind:"accessor",name:"customImageElement",static:!1,private:!1,access:{has:e=>"customImageElement"in e,get:e=>e.customImageElement,set:(e,t)=>{e.customImageElement=t}},metadata:c},y,x),iu(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			display: block;
			position: relative;
			-webkit-user-select: text;
			-moz-user-select: text;
			-ms-user-select: text;
			user-select: text;
			overflow: hidden;
			border-radius: 3px;
		}

		.discord-image-attachment {
			color: #dcddde;
			display: flex;
			font-size: 13px;
			line-height: 150%;
			margin-bottom: 8px;
			margin-top: 8px;
		}
	`;#P=id(this,u,void 0);get url(){return this.#P}set url(e){this.#P=e}#ez=(id(this,d),id(this,f,void 0));get height(){return this.#ez}set height(e){this.#ez=e}#eM=(id(this,p),id(this,m,void 0));get width(){return this.#eM}set width(e){this.#eM=e}#eS=(id(this,g),id(this,v,"discord image attachment"));get alt(){return this.#eS}set alt(e){this.#eS=e}#eC=(id(this,b),id(this,y,!1));get customImageElement(){return this.#eC}set customImageElement(e){this.#eC=e}componentWillRender(){this.customImageElement||function(e){if(!nm.test(e))throw new nl(`The url of an image for discord-image-attachment should match the regex ${nm}`)}(this.url)}render(){return Y`
			<div class="discord-image-attachment">
				<div class="discord-image-wrapper" style="${na({height:`${this.height}px`,width:`${this.width}px`})}">
					${eK(this.customImageElement,()=>Y`<slot></slot>`,()=>Y`<img
								alt=${eH(this.alt)}
								src=${eH(this.url)}
								height=${eH(this.height)}
								width=${eH(this.width)}
							/>`)}
				</div>
			</div>
		`}constructor(){super(...arguments),id(this,x)}static{id(t,l)}},t})();var im=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ig=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iv=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p,m=[ev("discord-input-text")],g=[],v=em,b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[],D=[],H=[],R=[],B=[];return class extends v{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(v[Symbol.metadata]??null):void 0;n=[ex({reflect:!0,attribute:"type",type:String})],i=[ex({reflect:!0,attribute:"required",type:Boolean})],r=[ex({reflect:!0,attribute:"label",type:String})],o=[ex({reflect:!0,attribute:"placeholder",type:String})],s=[ex({reflect:!0,attribute:"min-length",type:Number})],a=[ex({reflect:!0,attribute:"max-length",type:Number})],l=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],h=[ex({type:String,reflect:!0,attribute:"default-value"})],u=[ew()],d=[ew()],f=[ew()],p=[ew()],im(this,null,n,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},b,y),im(this,null,i,{kind:"accessor",name:"required",static:!1,private:!1,access:{has:e=>"required"in e,get:e=>e.required,set:(e,t)=>{e.required=t}},metadata:c},x,w),im(this,null,r,{kind:"accessor",name:"label",static:!1,private:!1,access:{has:e=>"label"in e,get:e=>e.label,set:(e,t)=>{e.label=t}},metadata:c},k,_),im(this,null,o,{kind:"accessor",name:"placeholder",static:!1,private:!1,access:{has:e=>"placeholder"in e,get:e=>e.placeholder,set:(e,t)=>{e.placeholder=t}},metadata:c},z,M),im(this,null,s,{kind:"accessor",name:"minLength",static:!1,private:!1,access:{has:e=>"minLength"in e,get:e=>e.minLength,set:(e,t)=>{e.minLength=t}},metadata:c},S,C),im(this,null,a,{kind:"accessor",name:"maxLength",static:!1,private:!1,access:{has:e=>"maxLength"in e,get:e=>e.maxLength,set:(e,t)=>{e.maxLength=t}},metadata:c},T,E),im(this,null,l,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},A,O),im(this,null,h,{kind:"accessor",name:"defaultValue",static:!1,private:!1,access:{has:e=>"defaultValue"in e,get:e=>e.defaultValue,set:(e,t)=>{e.defaultValue=t}},metadata:c},j,P),im(this,null,u,{kind:"accessor",name:"value",static:!1,private:!1,access:{has:e=>"value"in e,get:e=>e.value,set:(e,t)=>{e.value=t}},metadata:c},I,$),im(this,null,d,{kind:"accessor",name:"hasWarning",static:!1,private:!1,access:{has:e=>"hasWarning"in e,get:e=>e.hasWarning,set:(e,t)=>{e.hasWarning=t}},metadata:c},N,L),im(this,null,f,{kind:"accessor",name:"calculatedMaxLength",static:!1,private:!1,access:{has:e=>"calculatedMaxLength"in e,get:e=>e.calculatedMaxLength,set:(e,t)=>{e.calculatedMaxLength=t}},metadata:c},D,H),im(this,null,p,{kind:"accessor",name:"calculatedCharactersCount",static:!1,private:!1,access:{has:e=>"calculatedCharactersCount"in e,get:e=>e.calculatedCharactersCount,set:(e,t)=>{e.calculatedCharactersCount=t}},metadata:c},R,B),im(null,e={value:t},m,{kind:"class",name:t.name,metadata:c},null,g),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		.discord-input-text {
			width: 100%;
			margin-bottom: 1em;
		}

		.discord-label-input-text {
			margin-bottom: 8px;
			font-size: 12px;
			line-height: 1.3333333333333333;
			font-weight: 700;
			text-transform: uppercase;
			letter-spacing: 0.02em;
			color: color-mix(in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%);
		}

		.discord-text-input-warning-length {
			display: flex;
			align-items: center;
			font-size: 12px;
			line-height: 1.3333333333333333;
			font-weight: 700;
			text-transform: normal !important;
			letter-spacing: 0.02em;
			color: #b0b5bc;
			gap: 3px;
		}

		.discord-text-input-warning-error-text {
			font-size: 12px;
			font-weight: 500;
			font-style: italic;
			text-transform: none;
		}

		.discord-text-input-warning-bottom-error-text {
			font-size: 12px;
			line-height: 1.3333333333333333;
			font-weight: 400;
		}

		.discord-text-input-required {
			padding-left: 4px;
			color: hsl(359 calc(1 * 87.3%) 59.8% / 1);
		}

		.discord-text-input-container {
			width: 100%;
			display: flex;
			flex-direction: column;
			position: relative;
		}

		.discord-text-input-paragraph {
			width: 100%;
			resize: none;
			box-sizing: border-box;
			height: 83px;
			padding: 8px 38.92px 8px 8px;
			border-radius: 3px;
			border: medium;
			background-color: #1e1f22;
			color: #b0b5bc;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
		}

		.discord-text-input-short {
			width: 100%;
			resize: none;
			box-sizing: border-box;
			height: 40px;
			padding: 8px 38.92px 8px 8px;
			border-radius: 3px;
			border: medium;
			background-color: #1e1f22;
			color: #b0b5bc;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
		}

		input,
		textarea,
		::placeholder {
			font-weight: 400;
			font-size: 16px;
			color: #b0b5bc;
			opacity: 0.8;
		}

		.discord-text-input-paragraph::-webkit-scrollbar {
			width: 8px;
			margin-right: 5px;
			background-color: transparent;
		}

		.discord-text-input-paragraph::-webkit-scrollbar-track {
			background-color: rgba(255, 255, 255, 0.2);
			margin-right: 1em auto;
			border-radius: 10px;
		}

		.discord-text-input-paragraph::-webkit-scrollbar-thumb {
			border-radius: 10px;
			background-color: rgba(0, 0, 0, 0.5);
			margin-right: 1em auto;
		}

		.discord-text-input-textarea-max-length {
			font-size: small;
			position: absolute;
			display: flex;
			color: #b0b5bc;
			right: 0;
			bottom: 0;
			padding-right: 16px;
		}

		:host .discord-text-input-warning-length * {
			color: color-mix(in oklab, hsl(358 calc(1 * 92.9%) 72.4% / 1) 100%, black 0%) !important;
		}

		:host([light-theme]) .discord-text-input-warning-length * {
			color: color-mix(in oklab, hsl(360 calc(1 * 60.2%) 39.4% / 1) 100%, black 0%) !important;
		}

		:host([light-theme]) .discord-text-input-short,
		:host([light-theme]) .discord-label-input-text {
			color: color-mix(in oklab, hsl(228 calc(1 * 6%) 32.5% / 1) 100%, black 0%);
		}

		:host([light-theme]) .discord-text-input-paragraph,
		:host([light-theme]) .discord-text-input-short {
			background-color: rgb(253, 253, 253);
			border: 1px solid #b0b5bc;
		}

		:host([light-theme]) input,
		:host([light-theme]) textarea,
		:host([light-theme]) ::placeholder {
			font-weight: 400;
			font-size: 16px;
			color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%);
			opacity: 0.8;
		}

		.discord-text-input-message-needed-input,
		.discord-text-input-message-needed-min-length {
			background-color: white;
			position: absolute;
			align-items: center;
			gap: 5px;
			left: 50%;
			transform: translateX(-50%);
			opacity: 0;
			display: none;
			transition: 0.5s;
			color: black;
			border-radius: 5px;
			text-align: center;
			font-family: system-ui;
			pointer-events: none;
			padding: 10px;
			min-width: 50%;
			border: black solid 1px;
			z-index: 25;
		}

		.discord-text-input-message-needed-input::after,
		.discord-text-input-message-needed-min-length::after {
			content: '';
			position: absolute;
			bottom: 100%; /* Positions the arrow above the div */
			left: 0;
			transform: translateX(50%);
			border-width: 10px !important; /* Arrow size */
			border-style: solid !important;
			border-color: transparent transparent white transparent !important; /* Arrow pointing up */
		}

		:host([light-theme]) .discord-text-input-message-needed-input::after,
		:host([light-theme]) .discord-text-input-message-needed-min-length::after {
			border-color: transparent transparent #bfbfbf transparent !important; /* Arrow pointing up */
		}

		.discord-text-input-message-needed-min-length::after {
			transform: translate(500%);
		}

		.discord-text-input-message-needed-min-length {
			left: 50% !important;
			width: max-content;
		}

		.icon {
			width: 25px;
			height: 25px;
			background-color: darkorange;
			border-radius: 5px;
			position: relative;
			display: flex;
			justify-content: center;
			align-items: center;
			color: white;
			font-weight: bold;
			font-size: 18px;
			line-height: 1;
			text-align: center;
		}

		.exclamation {
			display: flex;
			flex-direction: column;
			align-items: center;
			line-height: 1;
		}
	`;#g=ig(this,b,"paragraph");get type(){return this.#g}set type(e){this.#g=e}#eT=(ig(this,y),ig(this,x,!1));get required(){return this.#eT}set required(e){this.#eT=e}#eE=(ig(this,w),ig(this,k,void 0));get label(){return this.#eE}set label(e){this.#eE=e}#eA=(ig(this,_),ig(this,z,void 0));get placeholder(){return this.#eA}set placeholder(e){this.#eA=e}#eO=(ig(this,M),ig(this,S,0));get minLength(){return this.#eO}set minLength(e){this.#eO=e}#ej=(ig(this,C),ig(this,T,4e3));get maxLength(){return this.#ej}set maxLength(e){this.#ej=e}#l=(ig(this,E),ig(this,A,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#eP=(ig(this,O),ig(this,j,""));get defaultValue(){return this.#eP}set defaultValue(e){this.#eP=e}#eI=(ig(this,P),ig(this,I,""));get value(){return this.#eI}set value(e){this.#eI=e}#e$=(ig(this,$),ig(this,N,!1));get hasWarning(){return this.#e$}set hasWarning(e){this.#e$=e}#eN=(ig(this,L),ig(this,D,null));get calculatedMaxLength(){return this.#eN}set calculatedMaxLength(e){this.#eN=e}#eL=(ig(this,H),ig(this,R,0));get calculatedCharactersCount(){return this.#eL}set calculatedCharactersCount(e){this.#eL=e}connectedCallback(){super.connectedCallback(),this.defaultValue&&(this.value=this.defaultValue,this.calculatedCharactersCount=this.value.length)}resetState(){this.hasWarning=!1,this.calculatedMaxLength=null,this.calculatedCharactersCount=0,this.defaultValue?this.value=this.defaultValue:this.value=""}render(){return this.checkNeededArgument(),this.checkType(),Y`
			<div class="discord-input-text">
				<div class=${eD({"discord-text-input-warning-length":this.hasWarning})}>
					<h2 class="discord-label-input-text">
						${this.label.slice(0,45)}${eK(this.required&&!this.hasWarning,()=>Y`<span class="discord-text-input-required">*</span>`)}
					</h2>
					${eK(this.hasWarning,()=>Y`<span class="discord-text-input-warning-length discord-text-input-warning-error-text">
								- Must be between ${this.minLength} and ${this.maxLength} in length.</span
							>`)}
				</div>
				<div class="discord-text-input-container">
					${eK("paragraph"===this.type,()=>Y`
							<div class="discord-text-input-container">
								<textarea
									@input=${e=>this.handleInputChange(e)}
									.required=${this.required}
									.value=${this.value}
									class="discord-text-input-paragraph"
									type="text"
									minlength="${this.minLength}"
									maxlength="${this.maxLength}"
									placeholder="${eH(this.placeholder)}"
									rows="3"
								></textarea>
								<div class="discord-text-input-textarea-max-length">
									<span
										>${eK(this.valueIsNotNullOrUndefined(this.calculatedMaxLength),()=>this.calculatedMaxLength,()=>eK(this.value,()=>this.maxLength-this.value.length,()=>this.maxLength))}</span
									>
								</div>
							</div>
						`)}
					${eK("short"===this.type,()=>Y`<input
								@input=${e=>this.handleInputChange(e)}
								.required=${this.required}
								.value=${this.value}
								class="discord-text-input-short"
								type="text"
								minlength="${this.minLength}"
								maxlength="${this.maxLength}"
								placeholder="${eH(this.placeholder)}"
								rows="3"
							/>`)}
				</div>
				${eK(this.required,()=>Y`
						<div class="discord-text-input-message-needed-input">
							<div class="icon">
								<div class="exclamation">!</div>
							</div>
							<span>Please fill out this field.</span>
						</div>
					`)}
				${eK(this.valueIsNotNullOrUndefined(this.minLength),()=>Y`
						<div class="discord-text-input-message-needed-min-length">
							<div class="icon">
								<div class="exclamation">!</div>
							</div>
							<span
								>Increase this text to ${this.minLength} characters or more. You are currently using ${this.calculatedCharactersCount}
								characters</span
							>
						</div>
					`)}
				<div class=${eD({"discord-text-input-warning-length":this.hasWarning})}>
					<h2 class="discord-text-input-warning-length">
						${eK(this.hasWarning&&this.valueIsNotNullOrUndefined(this.minLength),()=>Y`<span class="discord-text-input-warning-bottom-error-text"
									>Must be ${this.minLength} characters or more in length.</span
								>`)}
					</h2>
				</div>
			</div>
		`}validInputTextTypes=(ig(this,B),new Set(["short","paragraph"]));checkNeededArgument(){if(this.label){if(!this.type)throw new nl("Type is required to input text")}else throw new nl("Label is required to input text")}checkType(){if("string"!=typeof this.type)throw TypeError("DiscordInputText `type` prop must be a string.");if(!this.validInputTextTypes.has(this.type))throw RangeError("DiscordInputText `type` prop must be one of: 'short', 'paragraph'")}valueIsNotNullOrUndefined(e){return null!=e}handleInputChange(e){let t=e?.target;if(this.value=t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement?t.value:"",t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement){let e=t.value.length;0===e&&0===this.minLength&&this.valueIsNotNullOrUndefined(this.maxLength)&&this.required?this.hasWarning=!0:this.hasWarning=e<this.minLength,this.calculatedMaxLength=this.maxLength-e,this.calculatedCharactersCount=e}let n=this.shadowRoot?.querySelector("div.discord-text-input-message-needed-input"),i=this.shadowRoot?.querySelector("div.discord-text-input-message-needed-min-length");t.value.length>=this.minLength&&i instanceof HTMLDivElement&&i.style.display&&(i.style.opacity="0",globalThis.setTimeout(()=>{i.style.display=""},1e3)),n instanceof HTMLDivElement&&n.style.display&&(n.style.opacity="0",globalThis.setTimeout(()=>{n.style.display=""},1e3))}static{ig(t,g)}},t})(),ib=Q`
<path
	fill="currentColor"
	fill-rule="evenodd"
	d="m16 7.6c0 .79-1.28 1.38-1.52 2.09s.44 2 0 2.59-1.84.35-2.46.8-.79 1.84-1.54 2.09-1.67-.8-2.47-.8-1.75 1-2.47.8-.92-1.64-1.54-2.09-2-.18-2.46-.8.23-1.84 0-2.59-1.54-1.3-1.54-2.09 1.28-1.38 1.52-2.09-.44-2 0-2.59 1.85-.35 2.48-.8.78-1.84 1.53-2.12 1.67.83 2.47.83 1.75-1 2.47-.8.91 1.64 1.53 2.09 2 .18 2.46.8-.23 1.84 0 2.59 1.54 1.3 1.54 2.09z"
/>
`,iy=Q`
	<path
		d="M10.5906 6.39993L9.19223 7.29993C8.99246 7.39993 8.89258 7.39993 8.69281 7.29993C8.59293 7.19993 8.39317 7.09993 8.29328 6.99993C7.89375 6.89993 7.5941 6.99993 7.29445 7.19993L6.79504 7.49993L4.29797 9.19993C3.69867 9.49993 2.99949 9.39993 2.69984 8.79993C2.30031 8.29993 2.50008 7.59993 2.99949 7.19993L5.99598 5.19993C6.79504 4.69993 7.79387 4.49993 8.69281 4.69993C9.49188 4.89993 10.0912 5.29993 10.5906 5.89993C10.7904 6.09993 10.6905 6.29993 10.5906 6.39993Z"
		fill="currentColor"
	/>
	<path
		d="M13.4871 7.79985C13.4871 8.19985 13.2874 8.59985 12.9877 8.79985L9.89135 10.7999C9.29206 11.1999 8.69276 11.3999 7.99358 11.3999C7.69393 11.3999 7.49417 11.3999 7.19452 11.2999C6.39545 11.0999 5.79616 10.6999 5.29674 10.0999C5.19686 9.89985 5.29674 9.69985 5.39663 9.59985L6.79499 8.69985C6.89487 8.59985 7.09463 8.59985 7.19452 8.69985C7.39428 8.79985 7.59405 8.89985 7.69393 8.99985C8.09346 8.99985 8.39311 8.99985 8.69276 8.79985L9.39194 8.39985L11.3896 6.99985L11.6892 6.79985C12.1887 6.49985 12.9877 6.59985 13.2874 7.09985C13.4871 7.39985 13.4871 7.59985 13.4871 7.79985Z"
		fill="currentColor"
	/>
`,ix=Q`
	<path d="M7.4,11.17,4,8.62,5,7.26l2,1.53L10.64,4l1.36,1Z" fill="currentColor" />
`;var iw=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ik=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let i_=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f=[ev("discord-invite")],p=[],m=em,g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[];return class extends m{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(m[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex()],o=[ex({type:Number})],s=[ex({type:Number})],a=[ex({type:Boolean})],l=[ex({type:Boolean})],h=[ex({attribute:"invite-title"})],u=[ex({attribute:"join-btn"})],d=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],iw(this,null,n,{kind:"accessor",name:"icon",static:!1,private:!1,access:{has:e=>"icon"in e,get:e=>e.icon,set:(e,t)=>{e.icon=t}},metadata:c},g,v),iw(this,null,i,{kind:"accessor",name:"name",static:!1,private:!1,access:{has:e=>"name"in e,get:e=>e.name,set:(e,t)=>{e.name=t}},metadata:c},b,y),iw(this,null,r,{kind:"accessor",name:"url",static:!1,private:!1,access:{has:e=>"url"in e,get:e=>e.url,set:(e,t)=>{e.url=t}},metadata:c},x,w),iw(this,null,o,{kind:"accessor",name:"online",static:!1,private:!1,access:{has:e=>"online"in e,get:e=>e.online,set:(e,t)=>{e.online=t}},metadata:c},k,_),iw(this,null,s,{kind:"accessor",name:"members",static:!1,private:!1,access:{has:e=>"members"in e,get:e=>e.members,set:(e,t)=>{e.members=t}},metadata:c},z,M),iw(this,null,a,{kind:"accessor",name:"verified",static:!1,private:!1,access:{has:e=>"verified"in e,get:e=>e.verified,set:(e,t)=>{e.verified=t}},metadata:c},S,C),iw(this,null,l,{kind:"accessor",name:"partnered",static:!1,private:!1,access:{has:e=>"partnered"in e,get:e=>e.partnered,set:(e,t)=>{e.partnered=t}},metadata:c},T,E),iw(this,null,h,{kind:"accessor",name:"inviteTitle",static:!1,private:!1,access:{has:e=>"inviteTitle"in e,get:e=>e.inviteTitle,set:(e,t)=>{e.inviteTitle=t}},metadata:c},A,O),iw(this,null,u,{kind:"accessor",name:"joinBtn",static:!1,private:!1,access:{has:e=>"joinBtn"in e,get:e=>e.joinBtn,set:(e,t)=>{e.joinBtn=t}},metadata:c},j,P),iw(this,null,d,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},I,$),iw(null,e={value:t},f,{kind:"class",name:t.name,metadata:c},null,p),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			background-color: #2f3136;
			border-radius: 4px;
			padding: 16px;
			max-width: 432px;
			min-width: 160px;
			width: 100%;
			box-sizing: border-box;
			display: flex;
			flex-direction: column;
		}

		:host([light-theme]) {
			background-color: #f2f3f5;
		}

		:host .discord-invite-header {
			font-weight: 700;
			font-size: 12px;
			line-height: 16px;
			margin-bottom: 12px;
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
			text-transform: uppercase;
			color: #b9bbbe;
		}

		:host([light-theme]) .discord-invite-header {
			color: #4f5660;
		}

		:host .discord-invite-root {
			display: flex;
			flex-flow: row wrap;
			gap: 16px;
		}

		:host .discord-invite-icon {
			background-color: #36393f;
			border-radius: 15px;
			margin-right: 16px;
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			width: 50px;
			height: 50px;
		}

		:host([light-theme]) .discord-invite-icon {
			background-color: #fff;
		}

		:host .discord-invite-info {
			font-family: 'gg sans', 'Noto Sans', WhitneyMedium, Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
			display: flex;
			flex: 1000 0 auto;
			align-items: center;
			max-width: 100%;
			display: flex;
		}

		.discord-invite-info-text-ellipsis {
			overflow: hidden;
			text-overflow: ellipsis;
		}

		:host .discord-invite-title {
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
			margin-bottom: 2px;
			color: white;
			font-size: 16px;
			line-height: 20px;
			font-weight: 700;
			display: flex;
			flex-direction: row;
		}

		:host([light-theme]) .discord-invite-title {
			color: #060607;
		}

		:host .discord-invite-name {
			flex: 1 1 auto;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		:host .discord-invite-counts {
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			font-size: 14px;
			font-weight: 600;
			text-overflow: ellipsis;
			overflow: hidden;
			color: #b9bbbe;
			line-height: 16px;
		}

		:host .discord-invite-counts-info {
			text-overflow: ellipsis;
			overflow: hidden;
			display: flex;
			align-items: center;
		}

		:host .discord-invite-status {
			display: block;
			margin-right: 4px;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			background-color: #747f8d;
		}

		:host .discord-invite-status-online {
			background-color: #3ba55d;
		}

		:host .discord-invite-count {
			-webkit-box-flex: 0;
			-ms-flex: 0 1 auto;
			flex: 0 1 auto;
			margin-right: 8px;
			color: #b9bbbe;
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
		}

		:host .discord-invite-join {
			display: flex;
			justify-content: center;
			align-items: center;
			height: 40px;
			padding: 0 20px;
			align-self: center;
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			line-height: 20px;
			border-radius: 3px;
			font-size: 14px;
			font-weight: 600;
			color: white !important;
			background-color: #3ba55d;
			-webkit-transition: background-color 0.17s ease;
			transition: background-color 0.17s ease;
			text-decoration: none;
			box-sizing: border-box;
			flex: 1 0 auto;
		}

		:host .discord-invite-join:hover {
			background-color: #2d7d46;
		}

		:host .discord-invite-badge {
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			margin-right: 8px;
			width: 16px;
			height: 16px;
			align-self: center;
			position: relative;
		}

		:host .discord-invite-badge-verified {
			color: #3ba55d;
		}

		:host .discord-invite-badge-partnered {
			color: #5865f2;
		}

		:host .discord-invite-badge-container {
			position: absolute;
			top: -0.05px;
			left: 0.05px;
			right: 0;
			bottom: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			pointer-events: none;
			color: white;
		}

		:host([light-theme]) .discord-invite-counts,
		:host([light-theme]) .discord-invite-count {
			color: #4f5660;
		}
	`;#eD=ik(this,g,tx.blue);get icon(){return this.#eD}set icon(e){this.#eD=e}#v=(ik(this,v),ik(this,b,"Discord Server"));get name(){return this.#v}set name(e){this.#v=e}#P=(ik(this,y),ik(this,x,void 0));get url(){return this.#P}set url(e){this.#P=e}#eH=(ik(this,w),ik(this,k,0));get online(){return this.#eH}set online(e){this.#eH=e}#eR=(ik(this,_),ik(this,z,0));get members(){return this.#eR}set members(e){this.#eR=e}#x=(ik(this,M),ik(this,S,!1));get verified(){return this.#x}set verified(e){this.#x=e}#eB=(ik(this,C),ik(this,T,!1));get partnered(){return this.#eB}set partnered(e){this.#eB=e}#eV=(ik(this,E),ik(this,A,"You've been invited to join a server"));get inviteTitle(){return this.#eV}set inviteTitle(e){this.#eV=e}#eF=(ik(this,O),ik(this,j,"Join"));get joinBtn(){return this.#eF}set joinBtn(e){this.#eF=e}#l=(ik(this,P),ik(this,I,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`<div class="discord-invite-header">${this.inviteTitle}</div>
			<div class="discord-invite-root">
				<div class="discord-invite-info">
					<img class="discord-invite-icon" src=${eH(this.icon)} alt=${eH(this.name)} />
					<div class="discord-invite-info-text-ellipsis">
						<div class="discord-invite-title">
							${eK(this.verified&&!this.partnered||!this.verified&&this.partnered,()=>{var e;return Y`<div class="discord-invite-badge">
										${e={"aria-label":this.partnered?"Discord Partner":"Verified",class:`discord-invite-badge-${this.partnered?"partnered":"verified"}`},Y`<svg ${e7(e)} class="discord-guild-badge" aria-hidden="false" width="16" height="16" viewBox="0 0 16 15.2">
		${ib}
	</svg>`}
										<div class="discord-invite-badge-container">
											${this.partnered?function(e={}){return Y`<svg ${e7(e)} class="partner-badge-overlay" aria-hidden="false" width="16" height="16" viewBox="0 0 16 16">
		${iy}
	</svg>`}():function(e={}){return Y`<svg ${e7(e)} class="verified-badge-overlay" aria-hidden="false" width="16" height="16" viewBox="0 0 16 15.2">
		${ix}
	</svg>`}()}
										</div>
									</div>`})}
							<span class="discord-invite-name">${this.name}</span>
						</div>
						<div class="discord-invite-counts">
							<div class="discord-invite-counts-info">
								<i class="discord-invite-status discord-invite-status-online"></i>
								<span class="discord-invite-count">${this.online.toLocaleString()} Online</span>
							</div>
							<div class="discord-invite-counts-info">
								<i class="discord-invite-status"></i>
								<span class="discord-invite-count">${this.members.toLocaleString()} Members</span>
							</div>
						</div>
					</div>
				</div>
				<a class="discord-invite-join" href=${eH(this.url)} target="_blank" rel="noopener noreferrer">${this.joinBtn}</a>
			</div>`}constructor(){super(...arguments),ik(this,$)}static{ik(t,p)}},t})();var iz=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iM=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iS=(()=>{let e,t,n=[ev("discord-italic")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;iz(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host > em {
			font-style: italic;
		}
	`;render(){return Y`
			<em>
				<slot></slot>
			</em>
		`}static{iM(t,i)}},t})();var iC=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iT=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iE=(()=>{let e,t,n=[ev("discord-list-item")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;iC(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host > li {
			margin-bottom: 4px;
		}
	`;checkParentElement(){if(this.parentElement?.tagName.toLowerCase()!=="discord-unordered-list"&&this.parentElement?.tagName.toLowerCase()!=="discord-ordered-list")throw new nl("All <discord-list-item> components must be direct children of <discord-unordered-list> or <discord-ordered-list>.")}render(){return this.checkParentElement(),Y`<li><slot></slot></li>`}static{iT(t,i)}},t})();function iA(e){return Number.parseInt(e,16)}function iO(e,t){return function(e,t){let{r:n,g:i,b:r,a:o}=e,s="number"==typeof t||"string"==typeof t&&Number.isFinite(Number(t))?t:o;return`rgba(${n}, ${i}, ${r}, ${s})`}(function({r:e,g:t,b:n,a:i}){return{r:iA(e),g:iA(t),b:iA(n),a:Number((iA(i)/255).toFixed(2))}}(function(e){let t=3===e.length||4===e.length,n=t?`${e.slice(0,1)}${e.slice(0,1)}`:e.slice(0,2);return{r:n,g:t?`${e.slice(1,2)}${e.slice(1,2)}`:e.slice(2,4),b:t?`${e.slice(2,3)}${e.slice(2,3)}`:e.slice(4,6),a:(t?`${e.slice(3,4)}${e.slice(3,4)}`:e.slice(6,8))||"ff"}}(e.startsWith("#")?e.slice(1):e)),t)}let ij=Q`
	<path
		fill-rule="evenodd"
		clip-rule="evenodd"
		fill="currentColor"
		d="M18.5 23c.88 0 1.7-.25 2.4-.69l1.4 1.4a1 1 0 0 0 1.4-1.42l-1.39-1.4A4.5 4.5 0 1 0 18.5 23Zm0-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
	/>
	<path
		fill="currentColor"
		d="M3 3a1 1 0 0 0 0 2h18a1 1 0 1 0 0-2H3ZM2 8a1 1 0 0 1 1-1h18a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1ZM3 11a1 1 0 1 0 0 2h11a1 1 0 1 0 0-2H3ZM2 16a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1ZM3 19a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H3Z"
	/>
`,iP=Q`
	<path
		fill="currentColor"
		d="M21.487 5.126L12.487 0.126C12.184 -0.042 11.818 -0.042 11.515 0.126L2.51498 5.126C2.19798 5.302 2.00098 5.636 2.00098 5.999C2.00098 6.693 2.11498 22.999 12.001 22.999C21.887 22.999 22.001 6.693 22.001 5.999C22.001 5.636 21.804 5.302 21.487 5.126ZM12.001 5.999C13.382 5.999 14.501 7.118 14.501 8.499C14.501 9.88 13.382 10.999 12.001 10.999C10.62 10.999 9.50098 9.88 9.50098 8.499C9.50098 7.118 10.62 5.999 12.001 5.999ZM8.25098 16C8.25098 13.699 9.69998 12.25 12.001 12.25C14.302 12.25 15.751 13.699 15.751 16H8.25098Z"
	/>
`,iI=Q`
	<path
		d="M11 3a1 1 0 1 1 2 0v2h5.75c.16 0 .3.07.4.2l2.63 3.5a.5.5 0 0 1 0 .6l-2.63 3.5a.5.5 0 0 1-.4.2H13v5h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-1c0-1.1.9-2 2-2h2v-5H2.8a.5.5 0 0 1-.44-.72L3.9 9.22a.5.5 0 0 0 0-.44L2.36 5.72A.5.5 0 0 1 2.81 5H11V3Z"
		fill="currentColor"
	/>
`;var i$=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iN=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iL=(()=>{let e,t,n,i,r,o,s=[ev("discord-mention")],a=[],l=em,h=[],u=[],d=[],f=[],p=[],m=[],g=[],v=[];return class extends l{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;n=[ex({type:Boolean,reflect:!0})],i=[ex({reflect:!0})],r=[ex({reflect:!0})],o=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],i$(this,null,n,{kind:"accessor",name:"highlight",static:!1,private:!1,access:{has:e=>"highlight"in e,get:e=>e.highlight,set:(e,t)=>{e.highlight=t}},metadata:c},h,u),i$(this,null,i,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},d,f),i$(this,null,r,{kind:"accessor",name:"color",static:!1,private:!1,access:{has:e=>"color"in e,get:e=>e.color,set:(e,t)=>{e.color=t}},metadata:c},p,m),i$(this,null,o,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},g,v),i$(null,e={value:t},s,{kind:"class",name:t.name,metadata:c},null,a),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #e3e7f8;
			background-color: hsla(235, 85.6%, 64.7%, 0.3);
			font-weight: 500;
			padding: 0 2px;
			border-radius: 3px;
			unicode-bidi: -moz-plaintext;
			unicode-bidi: plaintext;
			-webkit-transition:
				background-color 50ms ease-out,
				color 50ms ease-out;
			transition:
				background-color 50ms ease-out,
				color 50ms ease-out;
			cursor: pointer;
		}

		:host([type='role']) {
			background-color: rgba(#e3e7f8, 0.1);
		}

		:host([type='channel']) {
			position: relative;
		}

		:host([type='voice']),
		:host([type='locked']),
		:host([type='thread']),
		:host([type='forum']) {
			position: relative;
		}

		:host(:hover) {
			color: #fff;
			background-color: hsl(235, 85.6%, 64.7%);
		}

		:host([highlight][type='user']:hover) {
			text-decoration: underline;
			text-underline-offset: 1px;
		}

		:host([light-theme]) {
			color: #5865f2;
			background-color: hsla(235, 85.6%, 64.7%, 0.15);
		}

		:host([light-theme]:hover) {
			color: #ffffff;
			background-color: hsl(235, 85.6%, 64.7%);
		}

		.discord-mention-icon {
			width: 1rem;
			height: 1rem;
			margin-right: 4px;
			vertical-align: middle;
			margin-bottom: 0.2rem;
		}

		.no-wrap {
			white-space: nowrap;
		}
	`;#eU=iN(this,h,!1);get highlight(){return this.#eU}set highlight(e){this.#eU=e}#g=(iN(this,u),iN(this,d,"user"));get type(){return this.#g}set type(e){this.#g=e}#es=(iN(this,f),iN(this,p,void 0));get color(){return this.#es}set color(e){this.#es=e}setHoverColor=(iN(this,m),()=>{this.color&&(this.style.backgroundColor=iO(this.color,.3))});resetHoverColor=()=>{this.color&&(this.style.backgroundColor=iO(this.color,.1))};#l=iN(this,g,!1);get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}connectedCallback(){super.connectedCallback(),this.color&&"role"===this.type&&(this.addEventListener("mouseover",this.setHoverColor),this.addEventListener("mouseout",this.resetHoverColor))}disconnectedCallback(){this.removeEventListener("mouseover",this.setHoverColor),this.removeEventListener("mouseout",this.resetHoverColor),super.disconnectedCallback()}willUpdate(){this.color&&(this.style.color=this.color,"role"===this.type&&(this.style.backgroundColor=iO(this.color,.1)))}render(){return Y`<span class="no-wrap"
				>${ia(this.type,[["channel",()=>tO()],["user",()=>Y`@`],["role",()=>Y`@`],["voice",()=>tL()],["locked",()=>t$()],["thread",()=>tP()],["forum",()=>tE()],["server-guide",()=>(function(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-label="Server Guide"
		aria-hidden="false"
		role="img"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${iI}
	</svg>`})()],["channels-and-roles",()=>(function(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-label="Browse Channels"
		aria-hidden="false"
		role="img"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${ij}
	</svg>`})()],["customize-community",()=>(function(e={}){return Y`<svg
		${e7(e)}
		class="discord-mention-icon"
		aria-label="Customise Community"
		aria-hidden="false"
		role="img"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${iP}
	</svg>`})()],["slash",()=>Y`/`]])}</span
			><slot></slot>`}constructor(){super(...arguments),iN(this,v)}static{iN(t,a)}},t})(),iD=Q`
 	<path 
		fill="currentColor" 
 		d="M15.56 11.77c.2-.1.44.02.44.23a4 4 0 1 1-4-4c.21 0 .33.25.23.44a2.5 2.5 0 0 0 3.32 3.32Z"
 	/>
  	<path 
		fill="currentColor" 
  		fill-rule="evenodd" 
  		d="M22.89 11.7q.105.3 0 .6C22.27 13.9 19.1 21 12 21c-7.11 0-10.27-7.11-10.89-8.7a.83.83 0 0 1 0-.6C1.73 10.1 4.9 3 12 3c7.11 0 10.27 7.11 10.89 8.7m-4.5-3.62A15.1 15.1 0 0 1 20.85 12c-.38.88-1.18 2.47-2.46 3.92C16.87 17.62 14.8 19 12 19s-4.87-1.38-6.39-3.08A15.1 15.1 0 0 1 3.15 12c.38-.88 1.18-2.47 2.46-3.92C7.13 6.38 9.2 5 12 5s4.87 1.38 6.39 3.08" 
  		clip-rule="evenodd"
  	/>
`;var iH=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iR=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iB=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p,m,g,v,b,y,x,w,k,_,z,M,S,C=[ev("discord-message")],T=[],E=em,A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[],D=[],H=[],R=[],B=[],V=[],F=[],U=[],W=[],q=[],J=[],Z=[],Q=[],X=[],G=[],K=[],ee=[],et=[],en=[],ei=[],er=[],eo=[],es=[],ea=[],el=[],ec=[],eh=[],eu=[],ed=[],ef=[],ep=[],eg=[],eb=[],ey=[],ew=[],ek=[],e_=[],ez=[],eM=[],eS=[],eC=[];return class extends E{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(E[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex()],o=[ex({type:Boolean})],s=[ex({type:Boolean})],a=[ex({type:Boolean,attribute:"official-app"})],l=[ex({type:Boolean})],h=[ex({type:Boolean})],u=[ex({type:Boolean})],d=[ex({attribute:"role-color"})],f=[ex({attribute:"role-icon"})],p=[ex({attribute:"role-name"})],m=[ex({attribute:"clan-icon"})],g=[ex({attribute:"clan-tag"})],v=[ex({type:Boolean,reflect:!0})],b=[ex({type:Boolean,reflect:!0})],y=[ex({type:String,converter:e=>np(e,!1,!1),attribute:!0})],x=[ex({type:Boolean,attribute:"twenty-four"})],w=[ex({type:Boolean,attribute:"message-body-only"})],k=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],_=[e$({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],z=[e$({context:tV}),ex({type:Boolean,reflect:!0,attribute:"no-background"})],M=[ex({type:Boolean,reflect:!0,attribute:"has-thread"})],S=[ex({reflect:!1,attribute:"dismiss-message-clicked"})],iH(this,null,n,{kind:"accessor",name:"profile",static:!1,private:!1,access:{has:e=>"profile"in e,get:e=>e.profile,set:(e,t)=>{e.profile=t}},metadata:c},A,O),iH(this,null,i,{kind:"accessor",name:"author",static:!1,private:!1,access:{has:e=>"author"in e,get:e=>e.author,set:(e,t)=>{e.author=t}},metadata:c},j,P),iH(this,null,r,{kind:"accessor",name:"avatar",static:!1,private:!1,access:{has:e=>"avatar"in e,get:e=>e.avatar,set:(e,t)=>{e.avatar=t}},metadata:c},I,$),iH(this,null,o,{kind:"accessor",name:"bot",static:!1,private:!1,access:{has:e=>"bot"in e,get:e=>e.bot,set:(e,t)=>{e.bot=t}},metadata:c},N,L),iH(this,null,s,{kind:"accessor",name:"server",static:!1,private:!1,access:{has:e=>"server"in e,get:e=>e.server,set:(e,t)=>{e.server=t}},metadata:c},D,H),iH(this,null,a,{kind:"accessor",name:"officialApp",static:!1,private:!1,access:{has:e=>"officialApp"in e,get:e=>e.officialApp,set:(e,t)=>{e.officialApp=t}},metadata:c},R,B),iH(this,null,l,{kind:"accessor",name:"verified",static:!1,private:!1,access:{has:e=>"verified"in e,get:e=>e.verified,set:(e,t)=>{e.verified=t}},metadata:c},V,F),iH(this,null,h,{kind:"accessor",name:"op",static:!1,private:!1,access:{has:e=>"op"in e,get:e=>e.op,set:(e,t)=>{e.op=t}},metadata:c},U,W),iH(this,null,u,{kind:"accessor",name:"edited",static:!1,private:!1,access:{has:e=>"edited"in e,get:e=>e.edited,set:(e,t)=>{e.edited=t}},metadata:c},q,J),iH(this,null,d,{kind:"accessor",name:"roleColor",static:!1,private:!1,access:{has:e=>"roleColor"in e,get:e=>e.roleColor,set:(e,t)=>{e.roleColor=t}},metadata:c},Z,Q),iH(this,null,f,{kind:"accessor",name:"roleIcon",static:!1,private:!1,access:{has:e=>"roleIcon"in e,get:e=>e.roleIcon,set:(e,t)=>{e.roleIcon=t}},metadata:c},X,G),iH(this,null,p,{kind:"accessor",name:"roleName",static:!1,private:!1,access:{has:e=>"roleName"in e,get:e=>e.roleName,set:(e,t)=>{e.roleName=t}},metadata:c},K,ee),iH(this,null,m,{kind:"accessor",name:"clanIcon",static:!1,private:!1,access:{has:e=>"clanIcon"in e,get:e=>e.clanIcon,set:(e,t)=>{e.clanIcon=t}},metadata:c},et,en),iH(this,null,g,{kind:"accessor",name:"clanTag",static:!1,private:!1,access:{has:e=>"clanTag"in e,get:e=>e.clanTag,set:(e,t)=>{e.clanTag=t}},metadata:c},ei,er),iH(this,null,v,{kind:"accessor",name:"highlight",static:!1,private:!1,access:{has:e=>"highlight"in e,get:e=>e.highlight,set:(e,t)=>{e.highlight=t}},metadata:c},eo,es),iH(this,null,b,{kind:"accessor",name:"ephemeral",static:!1,private:!1,access:{has:e=>"ephemeral"in e,get:e=>e.ephemeral,set:(e,t)=>{e.ephemeral=t}},metadata:c},ea,el),iH(this,null,y,{kind:"accessor",name:"timestamp",static:!1,private:!1,access:{has:e=>"timestamp"in e,get:e=>e.timestamp,set:(e,t)=>{e.timestamp=t}},metadata:c},ec,eh),iH(this,null,x,{kind:"accessor",name:"twentyFour",static:!1,private:!1,access:{has:e=>"twentyFour"in e,get:e=>e.twentyFour,set:(e,t)=>{e.twentyFour=t}},metadata:c},eu,ed),iH(this,null,w,{kind:"accessor",name:"messageBodyOnly",static:!1,private:!1,access:{has:e=>"messageBodyOnly"in e,get:e=>e.messageBodyOnly,set:(e,t)=>{e.messageBodyOnly=t}},metadata:c},ef,ep),iH(this,null,k,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},eg,eb),iH(this,null,_,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},ey,ew),iH(this,null,z,{kind:"accessor",name:"noBackground",static:!1,private:!1,access:{has:e=>"noBackground"in e,get:e=>e.noBackground,set:(e,t)=>{e.noBackground=t}},metadata:c},ek,e_),iH(this,null,M,{kind:"accessor",name:"hasThread",static:!1,private:!1,access:{has:e=>"hasThread"in e,get:e=>e.hasThread,set:(e,t)=>{e.hasThread=t}},metadata:c},ez,eM),iH(this,null,S,{kind:"accessor",name:"dismissMessageClicked",static:!1,private:!1,access:{has:e=>"dismissMessageClicked"in e,get:e=>e.dismissMessageClicked,set:(e,t)=>{e.dismissMessageClicked=t}},metadata:c},eS,eC),iH(null,e={value:t},C,{kind:"class",name:t.name,metadata:c},null,T),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #dcddde;
			display: flex;
			flex-direction: column;
			font-size: 0.9em;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;

			position: relative;
			word-wrap: break-word;
			-webkit-user-select: text;
			-moz-user-select: text;
			-ms-user-select: text;
			user-select: text;
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			min-height: 1.375rem;
			padding-left: 1em;
			padding-right: 48px;
			margin-top: inherit;
			margin-bottom: inherit;
			line-height: 16px;
		}

		.discord-message-inner {
			display: flex;
			position: relative;
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
		}

		.discord-message-inner-center {
			align-items: center;
		}

		:host([message-body-only]) {
			margin-top: 0px !important;
			padding-top: 0.125rem !important;
			padding-bottom: 0.0625rem !important;
		}

		:host([highlight]),
		:host([ephemeral]) {
			padding-right: 5px;
			position: relative;
		}

		:host([highlight])::before,
		:host([ephemeral])::before {
			content: '';
			position: absolute;
			display: block;
			top: 0;
			left: 0;
			bottom: 0;
			pointer-events: none;
			width: 2px;
		}

		:host([highlight]) {
			background-color: rgba(250, 166, 26, 0.1);
		}

		:host([highlight][light-theme]) {
			background-color: rgba(250, 166, 26, 0.1);
		}

		:host([highlight])::before {
			background-color: #faa61a;
		}

		:host([light-theme][highlight])::before {
			background-color: #af7615;
		}

		:host([ephemeral]) {
			background-color: rgba(88, 101, 242, 0.05);
		}

		:host([ephemeral]:hover) {
			background-color: rgba(88, 101, 242, 0.1);
		}

		:host([ephemeral])::before {
			background-color: #5865f2;
		}

		:host([light-theme]) {
			color: #2e3338;
			border-color: #eceeef;
		}

		.discord-author-avatar {
			margin-right: 16px;
			margin-top: 5px;
			min-width: 40px;
			z-index: 1;
			display: flex;
		}

		.discord-author-avatar img {
			width: 40px;
			height: 40px;
			border-radius: 50%;
			cursor: pointer;
		}

		.discord-message-timestamp {
			color: #72767d;
			font-size: 12px;
			margin-left: 3px;
		}

		.discord-message-body-only-indent {
			width: 56px;
		}

		:host(:hover) .discord-message-timestamp-hover::before {
			content: attr(datetime);
		}

		:host([light-theme]) .discord-message-timestamp {
			color: #747f8d;
		}

		.discord-message-edited {
			color: #72767d;
			font-size: 10px;
		}

		:host([light-theme]) .discord-message-edited {
			color: #99aab5;
		}

		.discord-message-content {
			width: 100%;
			line-height: 160%;
			font-weight: normal;
			padding-top: 2px;
		}

		.discord-message-body {
			font-size: 1rem;
			font-weight: 400;
			word-break: break-word;
			position: relative;
		}

		:host([light-theme]) .discord-message-timestamp,
		:host([compact-mode]) .discord-message:hover .discord-message-timestamp {
			color: #99aab5;
		}

		:host([light-theme][compact-mode]).discord-message-timestamp {
			color: #d1d9de;
		}

		:host([compact-mode]) .discord-message-timestamp {
			display: inline-block;
			width: 3.1rem;
			text-align: right;
			font-size: 0.6875rem;
			line-height: 1.375rem;
			margin-right: 0.375rem;
			margin-left: 0;
			text-indent: 0;
		}

		:host([compact-mode]) .discord-message-body {
			line-height: 1.375rem;
			padding-left: 10px;
			margin-left: -6px;
		}

		:host([compact-mode]) .discord-message-compact-indent {
			padding-left: 10px;
		}

		:host .discord-message-markup {
			font-size: 1rem;
			line-height: 1.375rem;
			word-wrap: break-word;
			user-select: text;
			font-weight: 400;
			display: inline;
		}

		:host(:hover) {
			background-color: hsl(0 calc(1 * 0%) 0.8%/0.03);
		}

		:host([highlight]:hover) {
			background-color: hsl(40 calc(1 * 86.4%) 56.9%/0.08);
		}

		:host([has-thread]):after {
			width: 2rem;
			left: 2.2rem;
			top: 4.8rem;
			border-left: 2px solid #4f545c !important;
			border-bottom: 2px solid #4f545c !important;
			border-bottom-left-radius: 8px !important;
			bottom: 29px;
			content: '';
			position: absolute;
		}

		:host([light-theme][has-Thread]):after {
			border-color: #747f8d !important;
		}

		.discord-message-ephemeral {
			margin-top: 4px;
			font-size: 12px;
			font-weight: 400;
			color: #72767d;
		}

		:host([light-theme]) .discord-message-ephemeral {
			color: #747f8d;
		}

		.discord-message-ephemeral .discord-message-ephemeral-link {
			color: #00aff4;
			font-weight: 500;
			cursor: pointer;
		}

		.discord-message-ephemeral .discord-message-ephemeral-link:hover {
			text-decoration: underline;
		}

		.discord-message-ephemeral .discord-message-ephemeral-icon {
			margin-right: 4px;
			vertical-align: text-bottom;
		}
	`;#D=iR(this,A,void 0);get profile(){return this.#D}set profile(e){this.#D=e}#w=(iR(this,O),iR(this,j,"User"));get author(){return this.#w}set author(e){this.#w=e}#H=(iR(this,P),iR(this,I,void 0));get avatar(){return this.#H}set avatar(e){this.#H=e}#k=(iR(this,$),iR(this,N,!1));get bot(){return this.#k}set bot(e){this.#k=e}#_=(iR(this,L),iR(this,D,!1));get server(){return this.#_}set server(e){this.#_=e}#z=(iR(this,H),iR(this,R,!1));get officialApp(){return this.#z}set officialApp(e){this.#z=e}#x=(iR(this,B),iR(this,V,!1));get verified(){return this.#x}set verified(e){this.#x=e}#M=(iR(this,F),iR(this,U,!1));get op(){return this.#M}set op(e){this.#M=e}#R=(iR(this,W),iR(this,q,!1));get edited(){return this.#R}set edited(e){this.#R=e}#S=(iR(this,J),iR(this,Z,void 0));get roleColor(){return this.#S}set roleColor(e){this.#S=e}#C=(iR(this,Q),iR(this,X,void 0));get roleIcon(){return this.#C}set roleIcon(e){this.#C=e}#T=(iR(this,G),iR(this,K,void 0));get roleName(){return this.#T}set roleName(e){this.#T=e}#E=(iR(this,ee),iR(this,et,void 0));get clanIcon(){return this.#E}set clanIcon(e){this.#E=e}#A=(iR(this,en),iR(this,ei,void 0));get clanTag(){return this.#A}set clanTag(e){this.#A=e}#eU=(iR(this,er),iR(this,eo,!1));get highlight(){return this.#eU}set highlight(e){this.#eU=e}#eW=(iR(this,es),iR(this,ea,!1));get ephemeral(){return this.#eW}set ephemeral(e){this.#eW=e}#ek=(iR(this,el),iR(this,ec,new Date));get timestamp(){return this.#ek}set timestamp(e){this.#ek=e}#eq=(iR(this,eh),iR(this,eu,!1));get twentyFour(){return this.#eq}set twentyFour(e){this.#eq=e}#eJ=(iR(this,ed),iR(this,ef,!1));get messageBodyOnly(){return this.#eJ}set messageBodyOnly(e){this.#eJ=e}#l=(iR(this,ep),iR(this,eg,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#h=(iR(this,eb),iR(this,ey,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}#c=(iR(this,ew),iR(this,ek,!1));get noBackground(){return this.#c}set noBackground(e){this.#c=e}#eZ=(iR(this,e_),iR(this,ez,!1));get hasThread(){return this.#eZ}set hasThread(e){this.#eZ=e}#eY=(iR(this,eM),iR(this,eS,()=>{}));get dismissMessageClicked(){return this.#eY}set dismissMessageClicked(e){this.#eY=e}willUpdate(){this.hasThread=Array.from(this.children).some(e=>"discord-thread"===e.tagName.toLowerCase()),this.highlight=this.highlight||Array.from(this.children).some(e=>"discord-mention"===e.tagName.toLowerCase()&&e.hasAttribute("highlight")&&("user"===e.type||"role"===e.type))}handleSpaceToDismissMessage(e){"Space"===e.code&&(e.preventDefault(),e.stopPropagation(),this.dismissMessageClicked?.())}render(){let e={author:this.author,bot:this.bot,officialApp:this.officialApp,verified:this.verified,server:this.server,op:this.op,roleColor:this.roleColor,roleIcon:this.roleIcon,clanIcon:this.clanIcon,clanTag:this.clanTag,roleName:this.roleName},t=void 0!==this.profile&&Reflect.get(t_,this.profile)||{},n={...e,...t,avatar:this.resolveAvatar(t.avatar??this.avatar)},i=np(this.timestamp,this.compactMode,this.twentyFour)??void 0;return Y`
			<slot name="reply"></slot>
			<div
				class=${eD({"discord-message-inner":!0,"discord-message-inner-center":this.messageBodyOnly})}
			>
				${eK(this.compactMode&&!this.messageBodyOnly,()=>Y`<time datetime="${eH(i)}" class="discord-message-timestamp">${i}</time>`,()=>null)}
				${eK(this.messageBodyOnly,()=>Y`<time
							datetime="${eH(i)}"
							class=${eD({"discord-message-timestamp":!0,"discord-message-timestamp-hover":!0,"discord-message-body-only-indent":!this.compactMode})}
						></time>`,()=>null)}
				${eK(this.compactMode||this.messageBodyOnly,()=>null,()=>Y`<div class="discord-author-avatar">
							<img src="${eH(n.avatar)}" alt="${eH(n.author)}" />
						</div>`)}

				<div class="discord-message-content">
					${eK(this.compactMode||this.messageBodyOnly,()=>null,()=>Y`
							<discord-author-info
								author=${n.author??""}
								?bot=${n.bot??!1}
								?server=${n.server??!1}
								?official-app=${n.officialApp??!1}
								?verified=${n.verified??!1}
								?op=${n.op??!1}
								role-color=${n.roleColor??""}
								role-icon=${n.roleIcon??""}
								role-name=${n.roleName??""}
								clan-icon=${n.clanIcon??""}
								clan-tag=${n.clanTag??""}
							></discord-author-info
							><time datetime="${eH(i)}" class="discord-message-timestamp">${i}</time>
						`)}
					<div class="discord-message-body">
						${eK(this.compactMode,()=>Y`<discord-author-info
									author=${n.author??""}
									?bot=${n.bot??!1}
									?server=${n.server??!1}
									?official-app=${n.officialApp??!1}
									?verified=${n.verified??!1}
									?op=${n.op??!1}
									role-color=${n.roleColor??""}
									role-icon=${n.roleIcon??""}
									role-name=${n.roleName??""}
									clan-icon=${n.clanIcon??""}
									clan-tag=${n.clanTag??""}
								></discord-author-info>`,()=>null)}<span class="discord-message-markup"><slot></slot></span>
						${eK(this.edited,()=>Y`<span class="discord-message-edited">(edited)</span>`,()=>null)}
					</div>
					<div class="discord-message-compact-indent">
						<slot name="attachments"></slot>
						<slot name="embeds"></slot>
						<slot name="components"></slot>
						<slot name="reactions"></slot>
						<slot name="thread"></slot>
						${eK(this.ephemeral,()=>Y`
								<div class="discord-message-ephemeral">
									${(function(e={}){return Y`<svg
		${e7(e)}
		class="discord-message-ephemeral-icon"
		aria-hidden="false"
		width="16"
		height="16"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		${iD}
	</svg>`})()} Only you can see this •
									<span
										role="button"
										class="discord-message-ephemeral-link"
										@click=${this.dismissMessageClicked}
										@keydown=${this.handleSpaceToDismissMessage}
										>Dismiss message</span
									>
								</div>
							`,()=>null)}
					</div>
				</div>
			</div>
		`}resolveAvatar(e){return void 0===e?tk.default:tk[e]??e??tk.default}constructor(){super(...arguments),iR(this,eC)}static{iR(t,T)}},t})(),iV=Q`
	<path fill="currentColor" d="M17.3 18.7a1 1 0 0 0 1.4-1.4L13.42 12l5.3-5.3a1 1 0 0 0-1.42-1.4L12 10.58l-5.3-5.3a1 1 0 0 0-1.4 1.42L10.58 12l-5.3 5.3a1 1 0 1 0 1.42 1.4L12 13.42l5.3 5.3Z"></path>
`,iF=Q`
	<circle cx="12" cy="12" r="10" fill="transparent"></circle>
	<path fill="color-mix(in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%)" fill-rule="evenodd" d="M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm1.44-15.94L13.06 14a1.06 1.06 0 0 1-2.12 0l-.38-6.94a1 1 0 0 1 1-1.06h.88a1 1 0 0 1 1 1.06Zm-.19 10.69a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" clip-rule="evenodd"></path>
`;var iU=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iW=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iq=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d=[ev("discord-modal")],f=[],p=em,m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[];return class extends p{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(p[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex()],o=[ex({reflect:!0,attribute:"modal-id"})],s=[ex({reflect:!0,attribute:"modal-title"})],a=[ex({reflect:!1,noAccessor:!0,attribute:!1})],l=[ex({reflect:!1,noAccessor:!0,attribute:!1})],h=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],u=[ew()],iU(this,null,n,{kind:"accessor",name:"profile",static:!1,private:!1,access:{has:e=>"profile"in e,get:e=>e.profile,set:(e,t)=>{e.profile=t}},metadata:c},m,g),iU(this,null,i,{kind:"accessor",name:"author",static:!1,private:!1,access:{has:e=>"author"in e,get:e=>e.author,set:(e,t)=>{e.author=t}},metadata:c},v,b),iU(this,null,r,{kind:"accessor",name:"avatar",static:!1,private:!1,access:{has:e=>"avatar"in e,get:e=>e.avatar,set:(e,t)=>{e.avatar=t}},metadata:c},y,x),iU(this,null,o,{kind:"accessor",name:"modalId",static:!1,private:!1,access:{has:e=>"modalId"in e,get:e=>e.modalId,set:(e,t)=>{e.modalId=t}},metadata:c},w,k),iU(this,null,s,{kind:"accessor",name:"modalTitle",static:!1,private:!1,access:{has:e=>"modalTitle"in e,get:e=>e.modalTitle,set:(e,t)=>{e.modalTitle=t}},metadata:c},_,z),iU(this,null,a,{kind:"accessor",name:"submitForm",static:!1,private:!1,access:{has:e=>"submitForm"in e,get:e=>e.submitForm,set:(e,t)=>{e.submitForm=t}},metadata:c},M,S),iU(this,null,l,{kind:"accessor",name:"closeForm",static:!1,private:!1,access:{has:e=>"closeForm"in e,get:e=>e.closeForm,set:(e,t)=>{e.closeForm=t}},metadata:c},C,T),iU(this,null,h,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},E,A),iU(this,null,u,{kind:"accessor",name:"originalBodyOverflow",static:!1,private:!1,access:{has:e=>"originalBodyOverflow"in e,get:e=>e.originalBodyOverflow,set:(e,t)=>{e.originalBodyOverflow=t}},metadata:c},O,j),iU(null,e={value:t},d,{kind:"class",name:t.name,metadata:c},null,f),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		@keyframes modal-pop {
			0% {
				opacity: 0;
			}
		}

		*,
		:before,
		:after {
			border-width: 0 !important;
		}

		/* This does positioning, sizing, and transition */
		.discord-modal {
			pointer-events: none;
			position: fixed;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
			margin: 0;
			display: grid;
			height: 100%;
			width: 100%;
			max-height: none;
			max-width: none;
			justify-items: center;
			padding: 0;
			opacity: 0;
			overscroll-behavior: contain;
			z-index: 1002;
			background-color: transparent;
			color: inherit;
			transition-duration: 0.2s;
			transition-timing-function: ease;
			transition-property: all;
			overflow: hidden;
		}

		.discord-modal-open,
		.discord-modal:target,
		.discord-modal-toggle:checked + .discord-modal,
		.discord-modal[open] {
			pointer-events: auto;
			visibility: visible;
			opacity: 1;
		}

		:where(.discord-modal) {
			align-items: center;
		}

		.discord-modal-box {
			display: none;
			flex-direction: column;
			min-height: 0;
			max-width: 100%;
			background-color: oklab(0.321088 -0.000220731 -0.00934622);
			transform: translate(0, 0) rotate(0) skew(0) skewY(0) scaleX(0.9) scaleY(0.9);
			transition-property: all;
			transition-timing-function: ease;
			transition-duration: 0.2s;
			box-shadow: none;
			overflow-y: visible;
			border-radius: 4px;
		}

		.discord-modal-box:focus {
			outline: none;
			border: none;
		}

		.discord-modal-open .discord-modal-box,
		.discord-modal-toggle:checked + .discord-modal .discord-modal-box,
		.discord-modal:target .discord-modal-box,
		.discord-modal[open] .discord-modal-box {
			transform: translate(0, 0px) rotate(0) skew(0) skewY(0) scaleX(1) scaleY(1);
		}

		.discord-modal:not(dialog:not(.discord-modal-open)),
		.discord-modal::backdrop {
			background-color: rgba(0, 0, 0, 0.7);
			animation: modal-pop 0.2s ease-out;
		}

		.discord-modal-light-theme:not(dialog:not(.discord-modal-open)),
		.discord-modal-light-theme::backdrop {
			background-color: rgba(0, 0, 0, 0.54);
			backdrop-filter: blur(0px);
		}

		.discord-modal-root {
			background-color: oklab(0.321088 -0.000220731 -0.00934622);
			border-radius: 4px;
			display: flex;
			flex-direction: column;
			margin: 0 auto;
			pointer-events: all;
			position: relative;
			box-shadow:
				rgba(30, 31, 34, 0.6) 0px 0px 0px 1px,
				rgba(0, 0, 0, 0.2) 0px 2px 10px 0px;
			opacity: 1;
			transform: scale(1);
			width: 440px;
			max-height: 720px;
			min-height: 200px;
		}

		.discord-modal-content-container::-webkit-scrollbar {
			width: 5px;
			background-color: transparent;
		}

		.discord-modal-content-container::-webkit-scrollbar-track {
			background-color: transparent;
		}

		.discord-modal-content-container::-webkit-scrollbar-thumb {
			border-radius: 10px;
			background-color: rgba(0, 0, 0, 0.5);
		}

		.discord-modal-root-light-theme {
			box-shadow:
				0 0 0 1px hsl(210 calc(1 * 9.3%) 78.8% / 0.3),
				0 2px 10px 0 hsl(0 calc(1 * 0%) 0% / 0.1);
			background-color: color-mix(in oklab, hsl(0 calc(1 * 0%) 100% / 1) 100%, black 0%);
		}

		.discord-modal-header-container {
			flex: 0 0 auto;
			border-radius: 4px 4px 0 0;
			transition: box-shadow 0.1s ease-out;
			word-wrap: break-word;
			position: relative;
			padding: 16px;
			z-index: 1;
			overflow: hidden;
			flex-wrap: nowrap;
			justify-content: flex-start;
			align-items: center;
			flex-direction: row;
			display: flex;
		}

		.discord-modal-content-container {
			overflow: hidden auto;
			padding-right: 8px;
			position: relative;
			z-index: 0;
			border-radius: 5px 5px 0 0;
			padding-left: 16px;
			position: relative;
			z-index: 0;
			border-radius: 5px 5px 0 0;
			padding-left: 16px;
		}

		.discord-modal-actions-container {
			flex: 0 0 auto;
			box-shadow: inset 0 1px 0 hsl(220 calc(1 * 6.5%) 18% / 0.6);
			border-radius: 0 0 5px 5px;
			background-color: color-mix(in oklab, hsl(220 calc(1 * 6.5%) 18% / 1) 100%, black 0%);
			position: relative;
			padding: 16px;
			z-index: 1;
			overflow-x: hidden;
			flex-wrap: nowrap;
			justify-content: flex-start;
			align-items: center;
			flex-direction: row-reverse;
			display: flex;
		}

		.discord-modal-actions-container-light-theme {
			box-shadow: inset 0 1px 0 hsl(0 calc(1 * 0%) 97.6% / 0.6);
			background-color: color-mix(in oklab, hsl(220 calc(1 * 13%) 95.5% / 1) 100%, black 0%);
		}

		.discord-modal-avatar {
			margin-right: 0.5em;
			position: relative;
			min-width: 24px;
			width: 24px;
			height: 24px;
			border-radius: 50%;
		}

		.discord-modal-avatar img {
			width: 24px;
			height: 24px;
			border-radius: 50%;
		}

		.discord-modal-title {
			font-size: 24px;
			line-height: 30px;
			color: color-mix(in oklab, hsl(220 calc(1 * 13%) 95.5% / 1) 100%, black 0%);
		}

		.discord-modal-title-light-theme {
			color: color-mix(in oklab, hsl(240 calc(1 * 7.7%) 2.5% / 1) 100%, black 0%);
		}

		.discord-modal-close-button {
			position: absolute;
			top: 16px;
			right: 16px;
			height: 26px;
			padding: 4px;
			transition: opacity.2s ease-in-out;
			opacity: 0.5;
			cursor: pointer;
			border-radius: 3px;
			color: color-mix(in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%);
			box-sizing: content-box;
			width: auto;
			background: transparent;
			border: 0;
			margin: 0;
			display: flex;
			justify-content: center;
			align-items: center;
			font-size: 14px;
			font-weight: 500;
			line-height: 16px;
			-moz-user-select: none;
			user-select: none;
			outline: 0;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
			text-rendering: optimizeLegibility;
		}

		.discord-modal-close-button-light-theme {
			color: color-mix(in oklab, hsl(228 calc(1 * 6%) 32.5% / 1) 100%, black 0%);
		}

		.discord-modal-close-button:hover {
			opacity: 1;
			color: oklab(0.899401 -0.00192499 -0.00481987);
		}

		.discord-modal-close-button-light-theme:hover {
			color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%);
		}

		.discord-modal-close-button-content {
			background-image: linear-gradient(
				to top,
				transparent,
				transparent 1px,
				transparent 1px,
				transparent calc(1px + 1px),
				transparent calc(1px + 1px)
			);
		}

		.discord-modal-warning-container {
			margin-bottom: 8px;
			background: color-mix(in oklab, hsl(40 calc(1 * 86.4%) 56.9% / 0.1) 100%, hsl(0 0% 0% / 0.1) 0%);
			border: 1px solid color-mix(in oklab, hsl(40 calc(1 * 86.4%) 56.9% / 1) 100%, black 0%);
			color: color-mix(in oklab, hsl(0 calc(1 * 0%) 100% / 1) 100%, black 0%);
			display: flex;
			border-radius: 4px;
			font-weight: 500;
			padding: 8px;
			width: 100%;
			box-sizing: border-box;
		}

		.discord-modal-warning-container-light-theme {
			background: color-mix(in oklab, hsl(38 calc(1 * 78.6%) 38.4% / 0.1) 100%, hsl(0 0% 0% / 0.1) 0%);
			border: color-mix(in oklab, hsl(38 calc(1 * 78.6%) 38.4% / 1) 100%, black 0%);
			color: color-mix(in oklab, hsl(0 calc(1 * 0%) 0% / 1) 100%, black 0%);
		}

		.discord-modal-warning-icon {
			display: flex;
		}

		.discord-modal-warning {
			color: color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%);
			margin-left: 10px;
			flex: 1;
			align-self: center;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
			font-size: 14px;
			line-height: 1.2857142857142858;
			font-weight: 500;
		}

		.discord-modal-warning-light-theme {
			color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%);
		}

		.discord-modal-warning-icon-svg {
			fill: color-mix(in oklab, hsl(215 calc(1 * 8.8%) 73.3% / 1) 100%, black 0%);
			color: color-mix(in oklab, hsl(40 calc(1 * 86.4%) 56.9% / 1) 100%, black 0%);
			width: 24px;
			height: 24px;
			flex-shrink: 0;
		}

		.discord-modal-warning-icon-svg-light-theme {
			color: color-mix(in oklab, hsl(38 calc(1 * 78.6%) 38.4% / 1) 100%, black 0%);
			fill: none;
		}

		.discord-modal-warning-icon-svg-light-theme > path {
			fill: color-mix(in oklab, hsl(228 calc(1 * 6%) 32.5% / 1) 100%, black 0%);
		}

		.discord-modal-warning-author {
			font-weight: 600;
		}

		.discord-modal-button {
			align-items: center;
			background: none;
			border-radius: 3px;
			border: none;
			box-sizing: border-box;
			color: hsl(0 calc(1 * 0%) 100% / 1);
			display: flex;
			font-size: 14px;
			font-weight: 500;
			height: 38px;
			justify-content: center;
			line-height: 16px;
			min-height: 38px;
			min-width: 96px;
			padding: 2px 16px;
			position: relative;
			-moz-user-select: none;
			user-select: none;
			width: auto;
			cursor: pointer;
		}

		.discord-modal-button-submit {
			background-color: hsl(235 calc(1 * 85.6%) 64.7% / 1);
			transition:
				background-color 170ms ease,
				color 170ms ease;
		}

		.discord-modal-button-submit:hover {
			background-color: hsl(235 calc(1 * 51.4%) 52.4% / 1);
		}

		.discord-modal-button-submit:active {
			background-color: hsl(235 calc(1 * 46.7%) 44.1% / 1);
		}

		.discord-modal-button-cancel-light-theme {
			color: hsl(223 calc(1 * 5.8%) 52.9% / 1);
		}

		.discord-modal-button-cancel:hover > .discord-modal-button-content {
			--button--underline-color: hsl(0 calc(1 * 0%) 100% / 1);
		}

		.discord-modal-button-cancel-light-theme:hover > .discord-modal-button-content-light-theme {
			--button--underline-color: hsl(223 calc(1 * 5.8%) 52.9% / 1);
		}

		.discord-modal-button-content {
			--button--underline-color: transparent;
			margin: 0 auto;
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
			background-image: linear-gradient(
				to top,
				transparent,
				transparent 1px,
				var(--button--underline-color) 1px,
				var(--button--underline-color) calc(1px + 1px),
				transparent calc(1px + 1px)
			);
		}

		.discord-modal-slot-input-text {
			padding-right: 8px;
			padding-left: 20px;
			position: sticky;
			z-index: 3;
		}
	`;#D=iW(this,m,void 0);get profile(){return this.#D}set profile(e){this.#D=e}#w=(iW(this,g),iW(this,v,"User"));get author(){return this.#w}set author(e){this.#w=e}#H=(iW(this,b),iW(this,y,void 0));get avatar(){return this.#H}set avatar(e){this.#H=e}#$=(iW(this,x),iW(this,w,void 0));get modalId(){return this.#$}set modalId(e){this.#$=e}#eQ=(iW(this,k),iW(this,_,void 0));get modalTitle(){return this.#eQ}set modalTitle(e){this.#eQ=e}#eX=(iW(this,z),iW(this,M,void 0));get submitForm(){return this.#eX}set submitForm(e){this.#eX=e}#eG=(iW(this,S),iW(this,C,void 0));get closeForm(){return this.#eG}set closeForm(e){this.#eG=e}#l=(iW(this,T),iW(this,E,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#eK=(iW(this,A),iW(this,O,void 0));get originalBodyOverflow(){return this.#eK}set originalBodyOverflow(e){this.#eK=e}dialogRef=(iW(this,j),eY());handleClickCloseIcon(){this.dialogRef.value&&this.dialogRef.value.close()}handleFormSubmit(e){for(let t of(e.preventDefault(),e.stopPropagation(),this.shadowRoot?.querySelector("slot")?.assignedElements()??[]))if(t instanceof iv){let e=t.shadowRoot,n=e?.querySelector("input")??e?.querySelector("textarea");if(n?.attributes.getNamedItem("required")&&!n.value){let t=e?.querySelector("div.discord-text-input-message-needed-input");t instanceof HTMLDivElement&&!t.style.display&&(t.style.display="flex",globalThis.setTimeout(()=>{t.style.opacity="1"},1));return}if(n instanceof HTMLTextAreaElement&&n.value.length<Number(n.attributes.getNamedItem("minlength")?.value)&&n.value.length>0||n instanceof HTMLTextAreaElement&&n.value.length<Number(n.attributes.getNamedItem("minlength")?.value)&&n?.attributes.getNamedItem("required")){let n=e?.querySelector("div.discord-text-input-message-needed-min-length");n instanceof HTMLDivElement&&!n.style.display&&(n.style.display="flex",t.hasWarning=!0,globalThis.setTimeout(()=>{n.style.opacity="1"},1));return}}this.submitForm?.(),this.handleClickCloseIcon()}onCloseDialog(){globalThis.document.body.style.overflow=this.originalBodyOverflow??"scroll";let e=this.shadowRoot?.querySelector("div.discord-modal-box");for(let t of(e instanceof HTMLDivElement&&(e.style.display="none"),this.shadowRoot?.querySelector("slot")?.assignedElements()??[]))if(t instanceof iv){t.resetState();let e=t.shadowRoot,n=e?.querySelector("div.discord-text-input-message-needed-input"),i=e?.querySelector("div.discord-text-input-message-needed-min-length");n instanceof HTMLDivElement&&n.style.display&&(n.style.display="",n.style.opacity="0"),i instanceof HTMLDivElement&&i.style.display&&(i.style.display="",i.style.opacity="0")}this.closeForm?.()}render(){let e={author:this.author},t=void 0!==this.profile&&Reflect.get(t_,this.profile)||{},n={...e,...t,avatar:this.resolveAvatar(t.avatar??this.avatar)};return Y`
			<dialog
				${eG(this.dialogRef)}
				id="${eH(this.modalId)}"
				class=${eD({"discord-modal":!0,"discord-modal-light-theme":this.lightTheme})}
				@close=${this.onCloseDialog}
			>
				<div class="discord-modal-box">
					<form @submit=${this.handleFormSubmit}>
						<div aria-labelledby="discord-modal-title" role="dialog" tabindex="-1" aria-modal="true">
							<div class=${eD({"discord-modal-root":!0,"discord-modal-root-light-theme":this.lightTheme})}>
								<div class="discord-modal-header-container">
									<div class="discord-modal-avatar">
										<img src="${eH(n.avatar)}" alt="${eH(n.author)}" />
									</div>
									<div
										id="discord-modal-title"
										class=${eD({"discord-modal-title":!0,"discord-modal-title-light-theme":this.lightTheme})}
									>
										${this.modalTitle}
									</div>
									<button
										aria-label="Close"
										@click=${this.handleClickCloseIcon}
										type="button"
										class=${eD({"discord-modal-close-button":!0,"discord-modal-close-button-light-theme":this.lightTheme})}
									>
										<div class="discord-modal-close-button-content">${function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" aria-label="Close" role="img" width="24" height="24" fill="none" viewBox="0 0 24 24">
		${iV}
	</svg>`}()}</div>
									</button>
								</div>
								<div
									class=${eD({"discord-modal-content-container":!0,"discord-modal-content-container-light-theme":this.lightTheme})}
								>
									<div class="discord-modal-warning-container">
										<div class="discord-modal-warning-icon">
											${function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" aria-label="Warning" role="img" width="24" height="24" fill="none" viewBox="0 0 24 24">
		${iF}
	</svg>`}({class:"discord-modal-warning-icon-svg"+(this.lightTheme?" discord-modal-warning-icon-svg-light-theme":"")})}
										</div>
										<div
											class=${eD({"discord-modal-warning":!0,"discord-modal-warning-light-theme":this.lightTheme})}
										>
											This form will be submitted to <strong class="discord-modal-warning-author">${n.author}</strong>. Do
											not share passwords or other sensitive information.
										</div>
									</div>
									<div
										aria-hidden="true"
										style="position: absolute; pointer-events: none; min-height: 0px; min-width: 1px; flex: 0 0 auto; height: 0px;"
									></div>
								</div>
								<div class="discord-modal-slot-input-text">
									<slot></slot>
								</div>
								<div
									class=${eD({"discord-modal-actions-container":!0,"discord-modal-actions-container-light-theme":this.lightTheme})}
								>
									<button type="submit" class="discord-modal-button discord-modal-button-submit">
										<div class="discord-modal-button-content">Submit</div>
									</button>
									<button
										type="button"
										class=${eD({"discord-modal-button":!0,"discord-modal-button-cancel":!0,"discord-modal-button-cancel-light-theme":this.lightTheme})}
										@click=${this.handleClickCloseIcon}
									>
										<div
											class=${eD({"discord-modal-button-content":!0,"discord-modal-button-content-light-theme":this.lightTheme})}
										>
											Cancel
										</div>
									</button>
								</div>
							</div>
						</div>
					</form>
				</div>
			</dialog>
		`}resolveAvatar(e){return void 0===e?tk.default:tk[e]??e??tk.default}static{iW(t,f)}},t})();var iJ=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iZ=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iY=(()=>{let e,t,n,i,r=[ev("discord-ordered-list")],o=[],s=em,a=[],l=[],h=[],u=[];return class extends s{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(s[Symbol.metadata]??null):void 0;n=[ex({type:Number,reflect:!0})],i=[ew()],iJ(this,null,n,{kind:"accessor",name:"start",static:!1,private:!1,access:{has:e=>"start"in e,get:e=>e.start,set:(e,t)=>{e.start=t}},metadata:c},a,l),iJ(this,null,i,{kind:"accessor",name:"startLength",static:!1,private:!1,access:{has:e=>"startLength"in e,get:e=>e.startLength,set:(e,t)=>{e.startLength=t}},metadata:c},h,u),iJ(null,e={value:t},r,{kind:"class",name:t.name,metadata:c},null,o),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host > ol {
			list-style-image: initial;
			list-style-type: decimal;
			list-style-position: outside;
			margin-bottom: 0px;
			margin-top: 4px;
			margin-right: 0px;
			margin-left: calc(0.4em + 0.6em * var(--totalCharacters));
			padding: 0px;
		}
	`;#e0=iZ(this,a,1);get start(){return this.#e0}set start(e){this.#e0=e}#e1=(iZ(this,l),iZ(this,h,1));get startLength(){return this.#e1}set startLength(e){this.#e1=e}checkChildren(){if(!Array.from(this.children).every(e=>{let t=e.tagName.toLowerCase();return"discord-list-item"===t||"discord-unordered-list"===t||"discord-ordered-list"===t}))throw new nl("All direct children inside of a <discord-ordered-list> components must be one of <discord-unordered-list>, <discord-ordered-list>, or <discord-list-item>.")}willUpdate(){let e=Array.from(this.children).filter(e=>"discord-list-item"===e.tagName.toLowerCase()).length,t=this.start+e;this.startLength=t.toString().length}render(){return this.checkChildren(),Y`<ol start=${this.start} style="--totalCharacters:${this.startLength}">
			<slot></slot>
		</ol>`}constructor(){super(...arguments),iZ(this,u)}static{iZ(t,o)}},t})();var iQ=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},iX=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let iG="multiple-answers",iK="ended",i0="voted",i1="show-votes",i3=(()=>{let e,t,n,i,r,o,s,a,l,h,u=[ev("discord-poll")],d=[],f=em,p=[],m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[];return class extends f{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(f[Symbol.metadata]??null):void 0;n=[ex({type:String,attribute:"question",reflect:!0})],i=[ex({type:String,attribute:"time-end",reflect:!0})],r=[eI({context:iK}),ex({type:Boolean,attribute:"ended",reflect:!0})],o=[eI({context:iG}),ex({type:Boolean,reflect:!0,attribute:"multiple-answers"})],s=[eI({context:i0}),ex({type:Boolean,reflect:!0,attribute:"voted"})],a=[eI({context:i1}),ex({type:Boolean,reflect:!0,attribute:"show-results"})],l=[e$({context:tB}),ex({type:Boolean,reflect:!0,attribute:"compact-mode"})],h=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],iQ(this,null,n,{kind:"accessor",name:"question",static:!1,private:!1,access:{has:e=>"question"in e,get:e=>e.question,set:(e,t)=>{e.question=t}},metadata:c},p,m),iQ(this,null,i,{kind:"accessor",name:"timeEnd",static:!1,private:!1,access:{has:e=>"timeEnd"in e,get:e=>e.timeEnd,set:(e,t)=>{e.timeEnd=t}},metadata:c},g,v),iQ(this,null,r,{kind:"accessor",name:"pollEnded",static:!1,private:!1,access:{has:e=>"pollEnded"in e,get:e=>e.pollEnded,set:(e,t)=>{e.pollEnded=t}},metadata:c},b,y),iQ(this,null,o,{kind:"accessor",name:"multipleAnswers",static:!1,private:!1,access:{has:e=>"multipleAnswers"in e,get:e=>e.multipleAnswers,set:(e,t)=>{e.multipleAnswers=t}},metadata:c},x,w),iQ(this,null,s,{kind:"accessor",name:"pollVoted",static:!1,private:!1,access:{has:e=>"pollVoted"in e,get:e=>e.pollVoted,set:(e,t)=>{e.pollVoted=t}},metadata:c},k,_),iQ(this,null,a,{kind:"accessor",name:"showResults",static:!1,private:!1,access:{has:e=>"showResults"in e,get:e=>e.showResults,set:(e,t)=>{e.showResults=t}},metadata:c},z,M),iQ(this,null,l,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},S,C),iQ(this,null,h,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},T,E),iQ(null,e={value:t},u,{kind:"class",name:t.name,metadata:c},null,d),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			display: flex;
			flex-direction: column;
			background-color: color-mix(in oklab, hsl(220 calc(1 * 6.5%) 18% / 1) 100%, black 0%);
			border-radius: 8px;
			padding: 16px;
			width: 100%;
			max-width: 472px;
			min-width: 302px;
			box-sizing: border-box;
			position: relative;
			overflow: hidden;
		}

		:host([light-theme]) {
			border: 1px solid color-mix(in oklab, hsl(0 calc(1 * 0%) 0% / 0.08) 100%, hsl(0 0% 0% / 0.08) 0%);
			background-color: color-mix(in oklab, hsl(0 calc(1 * 0%) 100% / 1) 100%, black 0%) !important;
		}

		:host([light-theme]) * {
			color: black;
		}

		.discord-poll-question {
			color: color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%);
			margin: 0;
			font-size: 1rem;
			word-break: break-word;
			line-height: 1.25;
			font-weight: 500;
		}

		.discord-poll-select {
			font-size: 0.875rem;
			grid-area: prompt;
			color: color-mix(in oklab, hsl(214 calc(1 * 8.1%) 61.2% / 1) 100%, black 0%) !important;
		}

		.discord-poll-answers {
			display: grid;
			grid-template-columns: 1fr;
			grid-auto-rows: 1fr;
			grid-gap: 8px;
			gap: 8px;
			margin: 8px 0 16px;
		}

		.discord-poll-footer {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.discord-poll-footer-votes-time {
			display: flex;
			align-items: center;
			color: color-mix(in oklab, hsl(214 calc(1 * 8.1%) 61.2% / 1) 100%, black 0%);
			font-size: 0.875rem;
			line-height: 1.2857142857142858;
			font-weight: 400;
		}

		.discord-poll-footer-time::before {
			content: '∙';
			margin: 0px 0.5rem;
			font-weight: 800;
		}

		.discord-poll-footer-time {
			display: flex;
			align-items: center;
		}

		.discord-poll-footer-hover:hover {
			color: #fff;
			text-decoration: underline;
			cursor: pointer;
		}

		:host([light-theme]) .discord-poll-footer-hover:hover {
			color: black;
			text-decoration: underline;
			cursor: pointer;
		}

		:host([light-theme]) .discord-poll-color-show-results {
			color: black !important;
		}

		.discord-poll-color-show-results {
			color: #fff !important;
			font-size: 0.875rem;
			font-weight: 600;
		}

		.discord-poll-result-vote {
			display: flex;
			align-items: center;
			gap: 15px;
		}

		:host .discord-poll-button-vote {
			cursor: pointer;
			background-color: hsl(235 calc(1 * 85.6%) 64.7% / 1) !important;
			color: hsl(0 calc(1 * 0%) 100% / 1) !important;
			padding: 9px 16px;
			border: none;
			border-radius: 3px;
			font-weight: 600;
		}

		:host .discord-poll-button-remove-vote {
			cursor: pointer;
			background-color: color-mix(in oklab, hsl(228 calc(1 * 6.7%) 14.7% / 1) 100%, black 0%) !important;
			color: color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%) !important;
			padding: 9px 16px;
			border: none;
			border-radius: 3px;
			font-weight: 600;
		}

		:host([light-theme]) button * {
			color: white !important;
		}

		:host .discord-poll-button-vote-disabled {
			cursor: no-drop;
			opacity: 0.5;
		}
	`;#e3=iX(this,p,void 0);get question(){return this.#e3}set question(e){this.#e3=e}#e8=(iX(this,m),iX(this,g,"24h"));get timeEnd(){return this.#e8}set timeEnd(e){this.#e8=e}#e4=(iX(this,v),iX(this,b,!1));get pollEnded(){return this.#e4}set pollEnded(e){this.#e4=e}#e5=(iX(this,y),iX(this,x,!1));get multipleAnswers(){return this.#e5}set multipleAnswers(e){this.#e5=e}#e2=(iX(this,w),iX(this,k,!1));get pollVoted(){return this.#e2}set pollVoted(e){this.#e2=e}#e7=(iX(this,_),iX(this,z,!1));get showResults(){return this.#e7}set showResults(e){this.#e7=e}#h=(iX(this,M),iX(this,S,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}#l=(iX(this,C),iX(this,T,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#e6=(iX(this,E),!1);get selected(){return this.#e6}set selected(e){this.#e6=e}#e9=0;get totVotes(){return this.#e9}set totVotes(e){this.#e9=e}connectedCallback(){super.connectedCallback();let e=this.parentElement?.querySelectorAll("discord-poll-answer");if(e)for(let t=0;t<e?.length;t++)e[t].attributes.getNamedItem("selected")&&(this.selected=!0),this.totVotes+=e[t].attributes.getNamedItem("votes")?.nodeValue?Number(e[t].attributes.getNamedItem("votes")?.nodeValue):0}render(){let e=this.multipleAnswers?"Select one or more answers":"Select one answer";return Y`<div>
			<h4 class="discord-poll-question">${this.question}</h4>
			<div class="discord-poll-select">${e}</div>
			<div class="discord-poll-answers">
				<slot></slot>
			</div>
			<div class="discord-poll-footer">
				<div class="discord-poll-footer-votes-time">
					<span class="discord-poll-footer-hover">${this.totVotes} votes</span>
					<div class="discord-poll-footer-time">${this.pollEnded?"Poll closed":`${this.timeEnd} left`}</div>
				</div>
				${eK(!this.pollEnded&&!this.pollVoted&&!this.showResults,()=>Y`<div class="discord-poll-result-vote">
							<div class="discord-poll-footer-hover discord-poll-color-show-results">Show results</div>
							<button
								type="button"
								class="${eD({"discord-poll-button-vote":!0,"discord-poll-button-vote-disabled":!this.selected})}"
							>
								<div>Vote</div>
							</button>
						</div>`)}
				${eK(!this.pollEnded&&this.pollVoted||this.showResults,()=>Y`
						<button type="button" class="discord-poll-button-remove-vote">
							<div>${!this.pollEnded&&this.pollVoted?"Remove vote":"Go back to vote"}</div>
						</button>
					`)}
			</div>
		</div> `}static{iX(t,d)}},t})();var i8=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0},i4=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0};let i5=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f,p=[ev("discord-poll-answer")],m=[],g=em,v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[],N=[],L=[];return class extends g{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(g[Symbol.metadata]??null):void 0;n=[ex({type:String,attribute:"emoji",reflect:!0})],i=[ex({type:String,attribute:"answer",reflect:!0})],r=[ex({type:Number,attribute:"votes",reflect:!0})],o=[ex({type:Boolean,attribute:"selected",reflect:!0})],s=[e$({context:tB})],a=[e$({context:iG})],l=[e$({context:iK})],h=[e$({context:i0})],u=[e$({context:i1})],d=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],f=[ek({once:!1,capture:!0,passive:!0})],i4(this,null,n,{kind:"accessor",name:"emoji",static:!1,private:!1,access:{has:e=>"emoji"in e,get:e=>e.emoji,set:(e,t)=>{e.emoji=t}},metadata:c},b,y),i4(this,null,i,{kind:"accessor",name:"answer",static:!1,private:!1,access:{has:e=>"answer"in e,get:e=>e.answer,set:(e,t)=>{e.answer=t}},metadata:c},x,w),i4(this,null,r,{kind:"accessor",name:"votes",static:!1,private:!1,access:{has:e=>"votes"in e,get:e=>e.votes,set:(e,t)=>{e.votes=t}},metadata:c},k,_),i4(this,null,o,{kind:"accessor",name:"selected",static:!1,private:!1,access:{has:e=>"selected"in e,get:e=>e.selected,set:(e,t)=>{e.selected=t}},metadata:c},z,M),i4(this,null,s,{kind:"accessor",name:"compactMode",static:!1,private:!1,access:{has:e=>"compactMode"in e,get:e=>e.compactMode,set:(e,t)=>{e.compactMode=t}},metadata:c},S,C),i4(this,null,a,{kind:"accessor",name:"multipleAnswers",static:!1,private:!1,access:{has:e=>"multipleAnswers"in e,get:e=>e.multipleAnswers,set:(e,t)=>{e.multipleAnswers=t}},metadata:c},T,E),i4(this,null,l,{kind:"accessor",name:"pollEnded",static:!1,private:!1,access:{has:e=>"pollEnded"in e,get:e=>e.pollEnded,set:(e,t)=>{e.pollEnded=t}},metadata:c},A,O),i4(this,null,h,{kind:"accessor",name:"pollVoted",static:!1,private:!1,access:{has:e=>"pollVoted"in e,get:e=>e.pollVoted,set:(e,t)=>{e.pollVoted=t}},metadata:c},j,P),i4(this,null,u,{kind:"accessor",name:"showResult",static:!1,private:!1,access:{has:e=>"showResult"in e,get:e=>e.showResult,set:(e,t)=>{e.showResult=t}},metadata:c},I,$),i4(this,null,d,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},N,L),i4(this,null,f,{kind:"method",name:"_onClick",static:!1,private:!1,access:{has:e=>"_onClick"in e,get:e=>e._onClick},metadata:c},null,v),i4(null,e={value:t},p,{kind:"class",name:t.name,metadata:c},null,m),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		.discord-answer-container {
			display: flex;
			cursor: pointer;
		}

		.discord-answer-emoji {
			width: 24px;
			height: 24px;
			margin-right: 2px;
			border-radius: 3px;
		}

		.discord-checkbox-div-multiple-answer {
			flex-shrink: 0;
			width: 20px;
			height: 20px;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 3px;
			background-color: transparent;
			border: 2px solid color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%);
		}

		.discord-checkbox-div-multiple-answer-selected {
			width: 20px;
			height: 20px;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 3px;
			background-color: hsl(235 calc(1 * 85.6%) 64.7% / 1);
		}

		.discord-checkbox-div-answer-selected-ended-winner {
			width: 24px;
			height: 24px;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 99px;
			background-color: seagreen;
		}

		.discord-checkbox-div-answer-selected-ended-no-winner {
			width: 24px;
			height: 24px;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 99px;
			background-color: white;
			color: black !important;
		}

		.discord-checkbox-div-answer-selected-voted {
			width: 24px;
			height: 24px;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 99px;
			background-color: hsl(235 calc(1 * 85.6%) 64.7% / 1);
		}

		.discord-checkbox-div-answer {
			flex-shrink: 0;
			width: 20px;
			height: 20px;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 99px;
			background-color: transparent;
			border: 2px solid color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%);
		}

		.discord-checkbox-div-answer-selected {
			margin: 2px;
			width: 10px;
			height: 10px;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 99px;
			border: 2px solid transparent;
			background-color: color-mix(in oklab, hsl(235 calc(1 * 86.1%) 77.5% / 1) 100%, black 0%);
		}

		.discord-answer-hidden {
			display: none;
		}

		.discord-answer-flex {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		.discord-answer-selected {
			outline: 1px solid color-mix(in oklab, hsl(235 calc(1 * 86.1%) 77.5% / 1) 100%, black 0%) !important;
		}

		.discord-answer-selected-ended {
			outline: 1px solid hsl(145 calc(1 * 65%) 39.2% / 1) !important;
		}

		.discord-answer {
			position: relative;
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			min-height: 50px;
			padding: 8px 16px;
			box-sizing: border-box;
			background-color: color-mix(in oklab, hsl(228 calc(1 * 6%) 32.5% / 0.3) 100%, hsl(0 0% 0% / 0.3) 0%);
			border-radius: 8px;
			color: color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%);
			word-break: break-word;
			overflow: hidden;
			outline: 1px solid transparent;
			z-index: 1;
			transition:
				background-color 170ms ease,
				outline-color 170ms ease;
		}

		:host([light-theme]) .discord-answer {
			background-color: color-mix(in oklab, hsl(223 calc(1 * 5.8%) 52.9% / 0.08) 100%, hsl(0 0% 0% / 0.08) 0%) !important;
		}

		:host([light-theme]) .discord-background-color-default {
			background-color: color-mix(in oklab, hsl(223 calc(1 * 5.8%) 52.9% / 0.2) 100%, hsl(0 0% 0% / 0.2) 0%) !important;
		}

		:host([light-theme]) .discord-awnswer-title,
		:host([light-theme]) .discord-quantity-votes,
		:host([light-theme]) .discord-percentage-votes {
			color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%) !important;
		}

		:host([light-theme]) .discord-checkbox-div-answer,
		:host([light-theme]) .discord-checkbox-div-multiple-answer {
			border-color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%) !important;
		}

		:host([light-theme]) .discord-checkbox-div-answer-selected-ended-no-winner {
			background-color: color-mix(in oklab, hsl(223 calc(1 * 6.7%) 20.6% / 1) 100%, black 0%);
			color: white !important;
		}

		.discord-answer-no-margin {
			margin: 0;
		}

		.discord-quantity-votes:hover {
			cursor: pointer;
			text-decoration: underline;
		}

		.discord-answer-backdround-color {
			content: '';
			position: absolute;
			height: 100%;
			left: 0;
			z-index: -1;
		}

		.discord-background-color-winner {
			background-color: color-mix(in oklab, hsl(145 calc(1 * 65%) 39.2% / 0.2) 100%, hsl(0 0% 0% / 0.2) 0%);
		}

		.discord-background-color-default {
			background-color: color-mix(in oklab, hsl(228 calc(1 * 6%) 32.5% / 0.48) 100%, hsl(0 0% 0% / 0.48) 0%);
		}

		.discord-background-color-selected {
			background-color: color-mix(in oklab, hsl(235 calc(1 * 85.6%) 64.7% / 0.2) 100%, hsl(0 0% 0% / 0.2) 0%);
		}
	`;#O=(i8(this,v),i8(this,b,void 0));get emoji(){return this.#O}set emoji(e){this.#O=e}#te=(i8(this,y),i8(this,x,void 0));get answer(){return this.#te}set answer(e){this.#te=e}#tt=(i8(this,w),i8(this,k,0));get votes(){return this.#tt}set votes(e){this.#tt=e}#e6=(i8(this,_),i8(this,z,!1));get selected(){return this.#e6}set selected(e){this.#e6=e}#h=(i8(this,M),i8(this,S,!1));get compactMode(){return this.#h}set compactMode(e){this.#h=e}#e5=(i8(this,C),i8(this,T,!1));get multipleAnswers(){return this.#e5}set multipleAnswers(e){this.#e5=e}#e4=(i8(this,E),i8(this,A,!1));get pollEnded(){return this.#e4}set pollEnded(e){this.#e4=e}#e2=(i8(this,O),i8(this,j,!1));get pollVoted(){return this.#e2}set pollVoted(e){this.#e2=e}#tn=(i8(this,P),i8(this,I,!1));get showResult(){return this.#tn}set showResult(e){this.#tn=e}#l=(i8(this,$),i8(this,N,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}#ti=(i8(this,L),0);get totalVotesPoll(){return this.#ti}set totalVotesPoll(e){this.#ti=e}#tr;get percentageVoted(){return this.#tr}set percentageVoted(e){this.#tr=e}#to=[];get arrayAnswers(){return this.#to}set arrayAnswers(e){this.#to=e}#ts=[];get winners(){return this.#ts}set winners(e){this.#ts=e}connectedCallback(){super.connectedCallback();let e=this.parentElement?.getElementsByTagName("discord-poll-answer");if(e)for(let t=0;t<e?.length;t++){let n=e[t].attributes.getNamedItem("votes")?Number(e[t].attributes.getNamedItem("votes")?.nodeValue):0;this.arrayAnswers.push({answer:e[t].attributes.getNamedItem("answer")?.nodeValue,value:n}),this.arrayAnswers=this.arrayAnswers.toSorted((e,t)=>t.value-e.value),this.totalVotesPoll+=n}for(let e=0;e<this.arrayAnswers?.length;e++)if(this.winners.includes(this.arrayAnswers[e].answer)||this.winners.push(this.arrayAnswers[e].answer),this.arrayAnswers[e+1]){if(this.arrayAnswers[e].value===this.arrayAnswers[e+1].value)this.winners.includes(this.arrayAnswers[e+1].answer)||this.winners.push(this.arrayAnswers[e+1].answer);else break}if(this.parentElement?.getAttribute("multiple-answers")!==""){let t=0;if(e)for(let n of e)n.selected&&t++;if(t>1)throw new nl("<discord-poll> single vote was selected more than 1 answer")}this.percentageVoted=this.votes/this.totalVotesPoll*100}render(){return this.percentageVoted="0"===this.percentageVoted.toPrecision(3).split(".")[1]?Number(this.percentageVoted.toPrecision(3).split(".")[0]):Number(this.percentageVoted.toPrecision(3)),Y`
			<label>
				<div class="${eD({"discord-answer-container":!this.pollVoted&&!this.pollEnded&&!this.showResult})}">
					<div
						class="${eD({"discord-answer":!0,"discord-answer-selected":this.selected&&!this.pollEnded&&!this.showResult,"discord-answer-selected-ended":this.pollEnded&&this.winners.includes(this.answer)})}"
					>
						<div
							class=${eD({"discord-answer-backdround-color":!0,"discord-background-color-selected":!this.pollEnded&&this.selected&&this.pollVoted,"discord-background-color-winner":this.pollEnded&&this.winners.includes(this.answer),"discord-background-color-default":this.pollEnded&&!this.winners.includes(this.answer)||!this.pollEnded&&!this.selected&&this.pollVoted||this.showResult})}
							style="width:${this.percentageVoted}%;"
						></div>
						<div class="discord-answer-flex">
							${eK(this.emoji,()=>Y`<img class="discord-answer-emoji" src="${this.emoji}" alt="emoji" />`)}
							<div class="discord-awnswer-title">${this.answer}</div>
						</div>
						<div class="discord-answer-flex">
							${eK(this.pollVoted||this.pollEnded||this.showResult,()=>Y`<h5 class="discord-answer-no-margin discord-quantity-votes">
										${this.votes} ${this.votes>1||0===this.votes?"votes":"vote"}
									</h5>`)}
							${eK(this.pollVoted||this.pollEnded||this.showResult,()=>Y`<h4 class="discord-answer-no-margin discord-percentage-votes">${this.percentageVoted}%</h4>`)}
							${eK(this.selected&&!this.showResult,()=>eK(this.multipleAnswers,()=>eK(this.pollEnded,()=>eK(this.winners.includes(this.answer),()=>Y`<div class="discord-checkbox-div-answer-selected-ended-winner">
																${nt({style:"width:24px;height:24px;"})}
															</div>`,()=>Y`<div class="discord-checkbox-div-answer-selected-ended-no-winner">
																${nt({style:"width:24px;height:24px;"})}
															</div>`),()=>eK(!this.pollVoted,()=>Y`<div class="discord-checkbox-div-multiple-answer-selected">
																${nt({style:"width:24px;height:24px;"})}
															</div>`,()=>Y`<div class="discord-checkbox-div-answer-selected-voted">
																${nt({style:"width:24px;height:24px;"})}
															</div>`)),()=>eK(this.pollEnded,()=>Y`<div class="discord-checkbox-div-answer-selected-ended-winner">
														${nt({style:"width:24px;height:24px;"})}
													</div>`,()=>eK(!this.pollVoted,()=>Y`
															<div class="discord-checkbox-div-answer">
																<div class="discord-checkbox-div-answer-selected"></div>
															</div>
														`,()=>Y`<div class="discord-checkbox-div-answer-selected-voted">
																${nt({style:"width:24px;height:24px;"})}
															</div>`))),()=>eK(!this.pollEnded&&!this.pollVoted&&!this.showResult,()=>Y`<div
												class="${eD({"discord-checkbox-div-multiple-answer":this.multipleAnswers,"discord-checkbox-div-answer":!this.multipleAnswers})}"
											></div>`))}
						</div>
					</div>
					<span class="discord-answer-hidden"><input type="checkbox" @click=${()=>this._onClick()} /></span>
				</div>
			</label>
		`}_onClick(){if(this.pollEnded||this.pollVoted)return;let e=this.parentElement,t=e?.shadowRoot?.querySelector("button.discord-poll-button-vote"),n=e?.getElementsByTagName("discord-poll-answer");if(this.selected){if(this.selected=!1,t){if(e?.getAttribute("multiple-answers")===""){let e=0;if(n)for(let t of n)t.selected&&e++;if(e>0){t.className="discord-poll-button-vote";return}}t.className="discord-poll-button-vote discord-poll-button-vote-disabled"}return}if(e?.getAttribute("multiple-answers")!==""&&n)for(let e of n)e.selected=!1;t&&(t.className="discord-poll-button-vote"),this.selected=!0}static{i8(t,m)}},t})();var i2=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},i7=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let i6=(()=>{let e,t,n=[ev("discord-pre")],i=[],r=em,o=[],s=[];return class extends r{static{t=this}static{let a="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;i2(this,null,[ex({type:Boolean,reflect:!0})],{kind:"accessor",name:"embed",static:!1,private:!1,access:{has:e=>"embed"in e,get:e=>e.embed,set:(e,t)=>{e.embed=t}},metadata:a},o,s),i2(null,e={value:t},n,{kind:"class",name:t.name,metadata:a},null,i),t=e.value,a&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})}static styles=c`
		:host pre {
			border-radius: 4px;
			padding: 0;
			font-size: 0.75rem;
			line-height: 1rem;
			margin-top: 6px;
			white-space: pre-wrap;
			background-clip: border-box;
			width: 90%;
			border: none;
		}

		:host([embed]) pre {
			margin: 0;
			margin-top: 6px;
			width: 100%;
		}
	`;#L=i7(this,o,!1);get embed(){return this.#L}set embed(e){this.#L=e}render(){return Y`<pre><slot></slot
		></pre>`}constructor(){super(...arguments),i7(this,s)}static{i7(t,i)}},t})();var i9=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},re=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rt=(()=>{let e,t,n=[ev("discord-quote")],i=[],r=em,o=[],s=[];return class extends r{static{t=this}static{let a="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;i9(this,null,[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:a},o,s),i9(null,e={value:t},n,{kind:"class",name:t.name,metadata:a},null,i),t=e.value,a&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})}static styles=c`
		:host {
			display: flex;
		}

		.discord-quote-divider {
			background-color: #4f545c;
			border-radius: 4px;
			font-size: 0.9em;
			font-style: normal;
			font-weight: 400;
			margin: 0;
			padding: 0;
			width: 4px;
		}

		:host([light-theme]) .discord-quote-divider {
			background-color: #c4c9ce;
		}

		blockquote {
			margin-block-end: unset;
			margin-block-start: unset;
			margin-inline-end: unset;
			margin-inline-start: unset;
			padding: 0 8px 0 12px;
		}
	`;#l=re(this,o,!1);get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`
			<div class="discord-quote-divider"></div>
			<!-- display: inline -->
			<blockquote><slot></slot></blockquote>
		`}constructor(){super(...arguments),re(this,s)}static{re(t,i)}},t})();var rn=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},ri=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rr=(()=>{let e,t,n,i,r,o,s,a,l=[ev("discord-reaction")],h=[],u=em,d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[];return class extends u{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(u[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex({type:Number})],o=[ex({type:Boolean,reflect:!0})],s=[ex({type:Boolean})],a=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],rn(this,null,n,{kind:"accessor",name:"emoji",static:!1,private:!1,access:{has:e=>"emoji"in e,get:e=>e.emoji,set:(e,t)=>{e.emoji=t}},metadata:c},d,f),rn(this,null,i,{kind:"accessor",name:"name",static:!1,private:!1,access:{has:e=>"name"in e,get:e=>e.name,set:(e,t)=>{e.name=t}},metadata:c},p,m),rn(this,null,r,{kind:"accessor",name:"count",static:!1,private:!1,access:{has:e=>"count"in e,get:e=>e.count,set:(e,t)=>{e.count=t}},metadata:c},g,v),rn(this,null,o,{kind:"accessor",name:"reacted",static:!1,private:!1,access:{has:e=>"reacted"in e,get:e=>e.reacted,set:(e,t)=>{e.reacted=t}},metadata:c},b,y),rn(this,null,s,{kind:"accessor",name:"interactive",static:!1,private:!1,access:{has:e=>"interactive"in e,get:e=>e.interactive,set:(e,t)=>{e.interactive=t}},metadata:c},x,w),rn(this,null,a,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},k,_),rn(null,e={value:t},l,{kind:"class",name:t.name,metadata:c},null,h),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host > *:first-child {
			border-radius: 0.5rem;
			cursor: pointer;
			flex-shrink: 0;
			margin-right: 0.25rem;
			margin-bottom: 0.25rem;
			user-select: none;
			transition: none 0.1s ease;
			transition-property: background-color, border-color;
			background-color: #2f3136;
			border: 1px solid transparent;
		}

		:host([light-theme]) > *:first-child {
			background-color: #f2f3f5;
		}

		:host > *:first-child:hover {
			background-color: #36393f;
			border-color: #fff2;
		}

		:host([light-theme]:not([reacted])) > *:first-child:hover {
			background-color: white;
			border-color: #0003;
		}

		:host([reacted]) > *:first-child {
			background-color: rgba(88, 101, 242, 0.15);
			border-color: #5865f2;
		}

		:host([light-theme][reacted]) > *:first-child {
			background-color: #e7e9fd;
		}

		:host .discord-reaction-inner {
			display: flex;
			align-items: center;
			padding: 0.125rem 0.375rem;
		}

		:host img {
			width: 1rem;
			height: 1rem;
			margin: 0.125rem 0;
			min-width: auto;
			min-height: auto;
			object-fit: contain;
			vertical-align: bottom;
		}

		:host .discord-reaction-count {
			font-size: 0.875rem;
			font-weight: 500;
			margin-left: 0.375rem;
			text-align: center;
			color: #b9bbbe;
		}

		:host([light-theme]) .discord-reaction-count {
			color: #4f5660;
		}

		:host([reacted]) .discord-reaction-count {
			color: #dee0fc;
		}

		:host([light-theme][reacted]) .discord-reaction-count {
			color: #5865f2;
		}
	`;#O=ri(this,d,void 0);get emoji(){return this.#O}set emoji(e){this.#O=e}#v=(ri(this,f),ri(this,p,":emoji:"));get name(){return this.#v}set name(e){this.#v=e}#ta=(ri(this,m),ri(this,g,1));get count(){return this.#ta}set count(e){this.#ta=e}#tl=(ri(this,v),ri(this,b,!1));get reacted(){return this.#tl}set reacted(e){this.#tl=e}#tc=(ri(this,y),ri(this,x,!1));get interactive(){return this.#tc}set interactive(e){this.#tc=e}#l=(ri(this,w),ri(this,k,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`<div class="discord-reaction-inner" @click=${this.handleReactionClick} @keydown=${this.handleReactionClick}>
			${eK(this.emoji?.includes("http")||this.emoji?.startsWith("/")||this.emoji?.startsWith("./"),()=>Y`<img src=${eH(this.emoji)} alt=${eH(this.name)} draggable="false" />`,()=>Y`<span>${this.emoji}</span>`)}
			<span class="discord-reaction-count">${this.count}</span>
		</div>`}handleReactionClick=(ri(this,_),e=>{this.interactive&&(e.shiftKey?this.count--:this.count++,this.count<=0&&(this.count=1))});static{ri(t,h)}},t})();var ro=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rs=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let ra=(()=>{let e,t,n=[ev("discord-reactions")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;ro(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host {
			display: flex;
			-webkit-box-flex: 1;
			-ms-flex: 1 0 auto;
			flex: 1 0 auto;
			align-items: center;
			flex-wrap: wrap;
		}
	`;render(){return Y`<slot></slot>`}static{rs(t,i)}},t})();var rl=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rc=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rh=(()=>{let e,t,n,i,r=[ev("discord-spoiler")],o=[],s=em,a=[],l=[],h=[],u=[];return class extends s{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(s[Symbol.metadata]??null):void 0;n=[ex({type:Boolean,reflect:!0})],i=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],rl(this,null,n,{kind:"accessor",name:"activated",static:!1,private:!1,access:{has:e=>"activated"in e,get:e=>e.activated,set:(e,t)=>{e.activated=t}},metadata:c},a,l),rl(this,null,i,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},h,u),rl(null,e={value:t},r,{kind:"class",name:t.name,metadata:c},null,o),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			background-color: #202225;
			border-radius: 3px;
			color: transparent;
			cursor: pointer;
		}

		:host([light-theme]) {
			background-color: #c4c9ce;
		}

		:host(:hover) {
			background-color: rgba(32, 34, 37, 0.8);
		}

		:host([light-theme]:hover) {
			background-color: #cfd3d7;
		}

		:host([activated]) {
			color: inherit;
			background-color: hsla(0, 0%, 100%, 0.1);
		}

		:host([light-theme][activated]) {
			background-color: #e5e5e5;
		}
	`;#th=rc(this,a,!1);get activated(){return this.#th}set activated(e){this.#th=e}#l=(rc(this,l),rc(this,h,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`<slot
			@click=${()=>{this.activated=!0}}
			@keydown=${()=>{this.activated=!0}}
		></slot>`}constructor(){super(...arguments),rc(this,u)}static{rc(t,o)}},t})();var ru=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0},rd=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0};let rf=(()=>{let e,t,n,i,r,o,s=[ev("discord-string-select-menu")],a=[],l=em,h=[],u=[],d=[],f=[],p=[],m=[],g=[];return class extends l{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;n=[ex({type:Boolean,attribute:"disabled"})],i=[ex({attribute:"placeholder"})],r=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],o=[ek({once:!1,capture:!0,passive:!0})],rd(this,null,n,{kind:"accessor",name:"disabled",static:!1,private:!1,access:{has:e=>"disabled"in e,get:e=>e.disabled,set:(e,t)=>{e.disabled=t}},metadata:c},u,d),rd(this,null,i,{kind:"accessor",name:"placeholder",static:!1,private:!1,access:{has:e=>"placeholder"in e,get:e=>e.placeholder,set:(e,t)=>{e.placeholder=t}},metadata:c},f,p),rd(this,null,r,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},m,g),rd(this,null,o,{kind:"method",name:"_onClick",static:!1,private:!1,access:{has:e=>"_onClick"in e,get:e=>e._onClick},metadata:c},null,h),rd(null,e={value:t},s,{kind:"class",name:t.name,metadata:c},null,a),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		.discord-string-select-menu {
			height: 36px;
			min-height: 36px;
			display: flex;
			align-items: center;
			justify-content: space-between;
			box-sizing: border-box;
			cursor: pointer;
			color: color-mix(in oklab, hsl(210 calc(1 * 9.1%) 87.1% / 1) 100%, black 0%);
			border: 1px solid;
			border-radius: 4px;
			background-color: color-mix(in oklab, hsl(225 calc(1 * 6.3%) 12.5% / 1) 100%, black 0%);
			border-color: color-mix(in oklab, hsl(225 calc(1 * 6.3%) 12.5% / 1) 100%, black 0%);
			padding: 8px !important;
			width: 90%;
			max-width: 400px;
			margin-right: 16px;
			transition: border 0.2s ease;
			font-weight: 500;
		}

		:host([light-theme]) .discord-string-select-menu {
			background-color: #ebebeb !important;
			border-color: #b5b5b5 !important;
			border: 1px solid;
			color: #2e3338;
		}

		:host([light-theme]) .discord-string-select-menu-option-slot {
			background-color: #ebebeb !important;
			border-color: #b5b5b5 !important;
			border: 1px solid;
			color: #2e3338;
		}

		.discord-string-select-menu-option-slot {
			overflow-y: auto;
			overflow-x: hidden;
			color: currentColor;
			border: none;
			border-top-left-radius: 0px;
			border-top-right-radius: 0px;
			border-color: color-mix(in oklab, hsl(225 calc(1 * 6.3%) 12.5% / 1) 100%, black 0%);
			background-color: color-mix(in oklab, hsl(220 calc(1 * 6.5%) 18% / 1) 100%, black 0%);
			cursor: pointer;
			box-sizing: border-box;
			border-radius: 4px;
			gap: 10px;
			display: block;
			max-height: 190px;
			position: absolute;
			width: 90%;
			max-width: 400px;
			z-index: 1002;
		}

		.discord-string-select-menu-option-slot::-webkit-scrollbar {
			width: 5px;
			background-color: transparent;
		}

		.discord-string-select-menu-option-slot::-webkit-scrollbar-track {
			background-color: transparent;
		}

		.discord-string-select-menu-option-slot::-webkit-scrollbar-thumb {
			border-radius: 10px;
			background-color: rgba(0, 0, 0, 0.3);
		}

		.discord-string-select-menu-label {
			width: 100%;
		}

		.discord-string-select-inside-menu {
			padding: 8px 8px 8px 12px;
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.discord-string-select-menu-hidden {
			display: none;
		}

		.discord-string-select-menu-disabled {
			cursor: not-allowed !important;
			opacity: 0.5;
		}

		.discord-string-select-inside-menu:hover {
			border-color: black;
			cursor: pointer;
		}

		.discord-string-select-menu-rotated {
			transform: rotate(-180deg);
		}

		.discord-expand-more-icon {
			margin-left: auto;
		}
	`;#I=(ru(this,h),ru(this,u,void 0));get disabled(){return this.#I}set disabled(e){this.#I=e}#eA=(ru(this,d),ru(this,f,"Make a selection"));get placeholder(){return this.#eA}set placeholder(e){this.#eA=e}#l=(ru(this,p),ru(this,m,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`
			<label
				class="${eD({"discord-string-select-menu-label":!0,"discord-string-select-menu":!0,"discord-string-select-menu-disabled":this.disabled})}"
			>
				<span>${this.placeholder}</span> ${nF({class:"discord-expand-more-icon"})}
				<span class="discord-string-select-menu-hidden"><input type="checkbox" @click=${this._onClick} /></span>
			</label>
			<div class="discord-string-select-menu-option-slot discord-string-select-menu-hidden"><slot></slot></div>
		`}_onClick(){let e=this.shadowRoot?.querySelectorAll("svg.discord-expand-more-icon").item(0),t=this.shadowRoot?.querySelectorAll("div.discord-string-select-menu-option-slot").item(0),n=this.shadowRoot?.querySelectorAll("label.discord-string-select-menu").item(0);n?.className.includes("discord-string-select-menu-disabled")||(t?.className.includes("discord-string-select-menu-hidden")?(t?.setAttribute("class","discord-string-select-menu-option-slot"),e?.setAttribute("class","discord-expand-more-icon discord-string-select-menu-rotated")):(t?.setAttribute("class","discord-string-select-menu-option-slot discord-string-select-menu-hidden"),e?.setAttribute("class","discord-expand-more-icon")))}constructor(){super(...arguments),ru(this,g)}static{ru(t,a)}},t})();var rp=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rm=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rg=(()=>{let e,t,n,i,r,o,s,a,l=[ev("discord-string-select-menu-option")],h=[],u=em,d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[];return class extends u{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(u[Symbol.metadata]??null):void 0;n=[ex({reflect:!0,attribute:"emoji"})],i=[ex({reflect:!0,attribute:"emoji-name"})],r=[ex({attribute:"label"})],o=[ex({attribute:"description"})],s=[ex({reflect:!1,noAccessor:!0,attribute:!1})],a=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],rp(this,null,n,{kind:"accessor",name:"emoji",static:!1,private:!1,access:{has:e=>"emoji"in e,get:e=>e.emoji,set:(e,t)=>{e.emoji=t}},metadata:c},d,f),rp(this,null,i,{kind:"accessor",name:"emojiName",static:!1,private:!1,access:{has:e=>"emojiName"in e,get:e=>e.emojiName,set:(e,t)=>{e.emojiName=t}},metadata:c},p,m),rp(this,null,r,{kind:"accessor",name:"label",static:!1,private:!1,access:{has:e=>"label"in e,get:e=>e.label,set:(e,t)=>{e.label=t}},metadata:c},g,v),rp(this,null,o,{kind:"accessor",name:"description",static:!1,private:!1,access:{has:e=>"description"in e,get:e=>e.description,set:(e,t)=>{e.description=t}},metadata:c},b,y),rp(this,null,s,{kind:"accessor",name:"selectOption",static:!1,private:!1,access:{has:e=>"selectOption"in e,get:e=>e.selectOption,set:(e,t)=>{e.selectOption=t}},metadata:c},x,w),rp(this,null,a,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},k,_),rp(null,e={value:t},l,{kind:"class",name:t.name,metadata:c},null,h),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		label {
			display: flex;
			align-items: center;
			max-width: 400px;
			padding: 8px 8px 8px 12px;
			gap: 10px;
			font-size: small;
			cursor: pointer;
		}

		label:hover {
			background-color: rgba(255, 255, 255, 0.1);
		}

		:host([light-theme]) {
			background-color: #f2f3f5 !important;
			border-color: #d9d9d9 !important;
			color: #2e3338;
		}

		:host([light-theme]) label:hover {
			background-color: rgba(204, 204, 204, 2) !important;
		}

		.discord-string-select-menu-option-emoji {
			margin-right: 4px;
			object-fit: contain;
			width: 1.375em;
			height: 1.375em;
			vertical-align: bottom;
		}

		.discord-string-select-menu-option-ellipsis-text {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		.discord-string-select-menu-option-hidden {
			display: none;
		}
	`;#O=rm(this,d,void 0);get emoji(){return this.#O}set emoji(e){this.#O=e}#j=(rm(this,f),rm(this,p,"emoji"));get emojiName(){return this.#j}set emojiName(e){this.#j=e}#eE=(rm(this,m),rm(this,g,void 0));get label(){return this.#eE}set label(e){this.#eE=e}#tu=(rm(this,v),rm(this,b,void 0));get description(){return this.#tu}set description(e){this.#tu=e}#td=(rm(this,y),rm(this,x,void 0));get selectOption(){return this.#td}set selectOption(e){this.#td=e}checkLabelIsProvided(){if(!this.label)throw new nl("The label of option is required")}#l=(rm(this,w),rm(this,k,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return this.checkLabelIsProvided(),Y`
			<label>
				${eK(this.emoji,()=>eK(this.emoji?.includes("http")||this.emoji?.startsWith("/")||this.emoji?.startsWith("./"),()=>Y`<img
								src=${this.emoji}
								alt=${eH(this.emojiName)}
								draggable="true"
								class="discord-string-select-menu-option-emoji"
							/>`,()=>Y`<span class="discord-string-select-menu-option-emoji">${this.emoji}</span>`))}
				<div class="discord-string-select-menu-option-ellipsis-text">
					<div class="discord-string-select-menu-option-ellipsis-text">
						<strong>${this.label}</strong>
					</div>
					${eK(this.description,()=>Y`<span>${this.description}</span>`)}
				</div>
				<span class="discord-string-select-menu-option-hidden"><input type="checkbox" @click=${()=>this.selectOption?.()} /></span>
			</label>
		`}constructor(){super(...arguments),rm(this,_)}static{rm(t,h)}},t})();var rv=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rb=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let ry=(()=>{let e,t,n=[ev("discord-subscript")],i=[],r=em,o=[],s=[];return class extends r{static{t=this}static{let a="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;rv(this,null,[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:a},o,s),rv(null,e={value:t},n,{kind:"class",name:t.name,metadata:a},null,i),t=e.value,a&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})}static styles=c`
		small {
			display: block;
			color: color-mix(in oklab, hsl(214 calc(1 * 8.1%) 61.2% / 1) 100%, black 0%);
			font-size: 0.8125rem;
			line-height: 1.11719rem;
		}

		:host([light-theme]) > small {
			color: color-mix(in oklab, hsl(228 calc(1 * 5.2%) 38% / 1) 100%, black 0%);
		}
	`;#l=rb(this,o,!1);get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`
			<small>
				<span>
					<slot></slot>
				</span>
			</small>
		`}constructor(){super(...arguments),rb(this,s)}static{rb(t,i)}},t})(),rx=Q`
	<path d="M4 0L0 4V8L4 12L8 8V4L4 0ZM7 7.59L4 10.59L1 7.59V4.41L4 1.41L7 4.41V7.59Z" fill="currentColor" />
	<path d="M2 4.83V7.17L4 9.17L6 7.17V4.83L4 2.83L2 4.83Z" fill="currentColor" />
`,rw=Q`
	<path
		fill="#3ba55c"
		fill-rule="evenodd"
		d="M17.7163041 15.36645368c-.0190957.02699568-1.9039523 2.6680735-2.9957762 2.63320406-3.0676659-.09785935-6.6733809-3.07188394-9.15694343-5.548738C3.08002193 9.9740657.09772497 6.3791404 0 3.3061316v-.024746C0 2.2060575 2.61386252.3152347 2.64082114.2972376c.7110335-.4971705 1.4917101-.3149497 1.80959713.1372281.19320342.2744561 2.19712724 3.2811005 2.42290565 3.6489167.09884826.1608492.14714912.3554431.14714912.5702838 0 .2744561-.07975258.5770327-.23701117.8751101-.1527655.2902036-.65262318 1.1664385-.89862055 1.594995.2673396.3768148.94804468 1.26429792 2.351016 2.66357424 1.39173858 1.39027775 2.28923588 2.07641807 2.67002628 2.34187563.4302146-.2452108 1.3086162-.74238132 1.5972981-.89423205.5447887-.28682915 1.0907006-.31944893 1.4568885-.08661115.3459689.2182151 3.3383754 2.21027167 3.6225641 2.41611376.2695862.19234426.4144887.5399137.4144887.91672846 0 .2969525-.089862.61190215-.2808189.88523346"
	/>
`,rk=Q`
	<g fill="none" fill-rule="evenodd">
		<path
			fill="#99AAB5"
			d="M0 14.25V18h3.75L14.81 6.94l-3.75-3.75L0 14.25zM17.71 4.04c.39-.39.39-1.02 0-1.41L15.37.29c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
		/>
		<path d="M0 0h18v18H0" />
	</g>
`,r_=Q`
	<g fill="none" fill-rule="evenodd">
		<path d="M0 0h18v18H0z" />
		<path
			fill="#99AAB5"
			d="M3.2765961.00034226C6.344262.0982016 9.949977 3.0722262 12.43353953 5.54908026c2.48356254 2.47685405 5.4658595 6.07177934 5.56358447 9.14478814 0 1.1000741-2.61386252 2.9908969-2.64082114 3.008894-.7110335.4971705-1.4917101.3149497-1.80959713-.1372281-.19320342-.2744561-2.19712724-3.2811005-2.42290565-3.6489167-.09884826-.1608492-.14714912-.3554431-.14714912-.5702838 0-.2744561.07975258-.5770327.23701117-.8751101.1527655-.2902036.65262318-1.1664385.89862055-1.594995-.2673396-.3768148-.94804468-1.26429792-2.351016-2.66357424C8.3695281 6.8223767 7.4720308 6.1362364 7.0912404 5.87077883c-.4302146.2452108-1.3086162.74238132-1.5972981.89423205-.5447887.28682915-1.0907006.31944893-1.4568885.08661115C3.6910849 6.63340693.6986784 4.64135036.4144897 4.43550827.1449035 4.243164.000001 3.89559457.000001 3.5187798c0-.29695252.089862-.61190217.2808189-.88523348.0190957-.02699568 1.9039523-2.6680735 2.9957762-2.63320406z"
		/>
	</g>
`,rz=Q`
	<path
		d="m16.908 8.39684-8.29587-8.295827-1.18584 1.184157 1.18584 1.18584-4.14834 4.1475v.00167l-1.18583-1.18583-1.185 1.18583 3.55583 3.55502-4.740831 4.74 1.185001 1.185 4.74083-4.74 3.55581 3.555 1.185-1.185-1.185-1.185 4.1475-4.14836h.0009l1.185 1.185z"
		fill="#b9bbbe"
	/>
`,rM=Q`
	<path
		fill="#b9bbbe"
		fill-rule="evenodd"
		d="M1.575 9a2.25 2.25 0 0 0 0 3.18l.345.345c.128.128.323.15.488.075a2.25 2.25 0 0 1 3 3 .43.43 0 0 0 .06.48l.352.345a2.25 2.25 0 0 0 3.18 0l5.077-5.077a.75.75 0 0 1 1.02-1.02L16.425 9a2.25 2.25 0 0 0 0-3.18l-.345-.352a.42.42 0 0 0-.488-.06 2.25 2.25 0 0 1-3-3 .42.42 0 0 0-.068-.488l-.345-.345a2.25 2.25 0 0 0-3.18 0L7.671 2.903a.75.75 0 0 1-1.02 1.02zm7.508-4.725a.75.75 0 1 0-1.057 1.05l.517.525A.75.75 0 1 0 9.6 4.785l-.517-.525Zm2.063 2.063a.75.75 0 1 0-1.057 1.057l.517.525a.75.75 0 0 0 1.057-1.065l-.517-.525Zm2.063 2.063a.75.75 0 0 0-1.057 1.057l.517.525a.75.75 0 0 0 1.057-1.065l-.517-.525Z"
		clip-rule="evenodd"
	/>
`,rS=Q`
	<path
		d="M10 0C4.486 0 0 4.486 0 10C0 15.515 4.486 20 10 20C15.514 20 20 15.515 20 10C20 4.486 15.514 0 10 0ZM9 4H11V11H9V4ZM10 15.25C9.31 15.25 8.75 14.691 8.75 14C8.75 13.31 9.31 12.75 10 12.75C10.69 12.75 11.25 13.31 11.25 14C11.25 14.691 10.69 15.25 10 15.25Z"
		fill-rule="evenodd"
		clip-rule="evenodd"
		fill="currentColor"
	/>
`,rC=Q`
	<path
		xmlns="http://www.w3.org/2000/svg"
		d="M18.4 4L12 10.4L5.6 4L4 5.6L10.4 12L4 18.4L5.6 20L12 13.6L18.4 20L20 18.4L13.6 12L20 5.6L18.4 4Z"
		fill="#ed4245"
	/>
`,rT=Q`
	<path
		fill="currentColor"
		d="M5.43309 21C5.35842 21 5.30189 20.9325 5.31494 20.859L5.99991 17H2.14274C2.06819 17 2.01168 16.9327 2.02453 16.8593L2.33253 15.0993C2.34258 15.0419 2.39244 15 2.45074 15H6.34991L7.40991 9H3.55274C3.47819 9 3.42168 8.93274 3.43453 8.85931L3.74253 7.09931C3.75258 7.04189 3.80244 7 3.86074 7H7.75991L8.45234 3.09903C8.46251 3.04174 8.51231 3 8.57049 3H10.3267C10.4014 3 10.4579 3.06746 10.4449 3.14097L9.75991 7H15.7599L16.4523 3.09903C16.4625 3.04174 16.5123 3 16.5705 3H18.3267C18.4014 3 18.4579 3.06746 18.4449 3.14097L17.7599 7H21.6171C21.6916 7 21.7481 7.06725 21.7353 7.14069L21.4273 8.90069C21.4172 8.95811 21.3674 9 21.3091 9H17.4099L17.0495 11.04H15.05L15.4104 9H9.41035L8.35035 15H10.5599V17H7.99991L7.30749 20.901C7.29732 20.9583 7.24752 21 7.18934 21H5.43309Z"
	/>
	<path
		fill="currentColor"
		d="M13.4399 12.96C12.9097 12.96 12.4799 13.3898 12.4799 13.92V20.2213C12.4799 20.7515 12.9097 21.1813 13.4399 21.1813H14.3999C14.5325 21.1813 14.6399 21.2887 14.6399 21.4213V23.4597C14.6399 23.6677 14.8865 23.7773 15.0408 23.6378L17.4858 21.4289C17.6622 21.2695 17.8916 21.1813 18.1294 21.1813H22.5599C23.0901 21.1813 23.5199 20.7515 23.5199 20.2213V13.92C23.5199 13.3898 23.0901 12.96 22.5599 12.96H13.4399Z"
	/>
`,rE=Q`
	<g fill="none" fill-rule="evenodd">
		<path d="M18 0H0v18h18z" />
		<path fill="#3ba55c" d="M0 8h14.2l-3.6-3.6L12 3l6 6-6 6-1.4-1.4 3.6-3.6H0" />
	</g>
`,rA=Q`
	<g fill="none" fill-rule="evenodd" stroke="none" stroke-width="1">
		<path d="M18 0H0v18h18z" />
		<path fill="#ed4245" d="M3.8 8l3.6-3.6L6 3 0 9l6 6 1.4-1.4L3.8 10H18V8" />
	</g>
`;var rO=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rj=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rP=(()=>{let e,t,n,i,r,o,s,a=[ev("discord-system-message")],l=[],h=em,u=[],d=[],f=[],p=[],m=[],g=[],v=[],b=[],y=[],x=[];return class extends h{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;n=[ex({type:String})],i=[ex({reflect:!0,attribute:"type"})],r=[ex({type:Boolean,reflect:!0,attribute:"channel-name"})],o=[ex({type:Boolean,reflect:!0,attribute:"has-thread"})],s=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],rO(this,null,n,{kind:"accessor",name:"timestamp",static:!1,private:!1,access:{has:e=>"timestamp"in e,get:e=>e.timestamp,set:(e,t)=>{e.timestamp=t}},metadata:c},u,d),rO(this,null,i,{kind:"accessor",name:"type",static:!1,private:!1,access:{has:e=>"type"in e,get:e=>e.type,set:(e,t)=>{e.type=t}},metadata:c},f,p),rO(this,null,r,{kind:"accessor",name:"channelName",static:!1,private:!1,access:{has:e=>"channelName"in e,get:e=>e.channelName,set:(e,t)=>{e.channelName=t}},metadata:c},m,g),rO(this,null,o,{kind:"accessor",name:"hasThread",static:!1,private:!1,access:{has:e=>"hasThread"in e,get:e=>e.hasThread,set:(e,t)=>{e.hasThread=t}},metadata:c},v,b),rO(this,null,s,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},y,x),rO(null,e={value:t},a,{kind:"class",name:t.name,metadata:c},null,l),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #8e9297;
			display: flex;
			font-weight: 400;
			font-size: 1rem;
			font-family: 'gg sans', 'Noto Sans', Whitney, 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif;
			padding: 0px 1em;

			position: relative;
			word-wrap: break-word;
			-webkit-user-select: text;
			-moz-user-select: text;
			-ms-user-select: text;
			user-select: text;
			-webkit-box-flex: 0;
			-ms-flex: 0 0 auto;
			flex: 0 0 auto;
			padding-right: 0;
			min-height: 1.375rem;
			padding-right: 48px !important;
			margin-top: 1.0625rem;
		}

		:host([light-theme]) {
			color: #2e3338;
			border-color: #eceeef;
		}

		:host([channel-name]) {
			color: #fff;
		}

		:host([light-theme][channel-name]) {
			color: #060607;
		}

		:host([type='boost']) svg {
			color: #ff73fa;
		}

		:host([type='alert']) svg {
			color: #faa81a;
		}

		:host([type='error']) svg {
			color: #faa81a;
		}

		:host .discord-message-icon {
			margin-right: 16px;
			margin-top: 5px;
			min-width: 40px;
			display: flex;
			align-items: flex-start;
			justify-content: center;
		}

		:host .discord-message-icon svg {
			width: 16px;
			height: 16px;
		}

		:host .discord-message-timestamp {
			color: #72767d;
			font-size: 12px;
			margin-left: 3px;
		}

		:host([light-theme]) .discord-message-timestamp {
			color: #747f8d;
		}

		:host .discord-message-content {
			width: 100%;
			line-height: 160%;
			font-weight: normal;
			padding-top: 2px;
			display: flex;
			flex-direction: column;
		}

		:host .discord-message-content ::slotted(i) {
			font-style: normal;
			cursor: pointer;
			color: white;
			font-weight: 500;
		}

		:host([light-theme]) .discord-message-content ::slotted(i) {
			color: #060607;
		}

		:host .discord-message-content ::slotted(i:hover) {
			text-decoration: underline;
		}

		:host(:hover) {
			background-color: rgba(4, 4, 5, 0.07);
		}

		:host([light-theme]:hover) {
			background-color: rgba(6, 6, 7, 0.02);
		}

		:host([has-thread]):after {
			width: 2rem;
			left: 2.2rem;
			top: 1.75rem;
			border-left: 2px solid #4f545c !important;
			border-bottom: 2px solid #4f545c !important;
			border-bottom-left-radius: 8px !important;
			bottom: 29px;
			content: '';
			position: absolute;
		}

		:host([light-theme][has-thread]):after {
			border-color: #747f8d !important;
		}
	`;#ek=rj(this,u,new Date);get timestamp(){return this.#ek}set timestamp(e){this.#ek=e}#g=(rj(this,d),rj(this,f,"join"));get type(){return this.#g}set type(e){this.#g=e}#d=(rj(this,p),rj(this,m,!1));get channelName(){return this.#d}set channelName(e){this.#d=e}#eZ=(rj(this,g),rj(this,v,!1));get hasThread(){return this.#eZ}set hasThread(e){this.#eZ=e}#l=(rj(this,b),rj(this,y,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}checkType(){if("string"!=typeof this.type)throw TypeError("DiscordSystemMessage `type` prop must be a string.");if(!["join","leave","call","missed-call","boost","edit","thread","pin","alert","error","upgrade"].includes(this.type))throw RangeError("DiscordSystemMessage `type` prop must be one of: 'join', 'leave', 'call', 'missed-call', 'boost', 'edit', 'thread', 'pin', 'alert', 'upgrade', 'error'")}willUpdate(){this.hasThread=Array.from(this.children).some(e=>"discord-thread"===e.tagName.toLowerCase())}render(){return this.timestamp=np(this.timestamp),this.checkType(),Y`<div class="discord-message-icon">
				${ia(this.type,[["join",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${rE}</svg>`})()],["leave",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${rA}</svg>`})()],["call",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${rw}</svg>`})()],["missed-call",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${r_}</svg>`})()],["edit",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${rk}</svg>`})()],["boost",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="24" height="24" viewBox="0 0 8 12">${rx}</svg>`})()],["thread",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="24" height="24" viewBox="0 0 24 24">${rT}</svg>`})()],["pin",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${rz}</svg>`})()],["alert",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="20" height="20" viewBox="0 0 20 20">${rS}</svg>`})()],["error",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="20" height="20" viewBox="0 0 20 20">${rC}</svg>`})()],["upgrade",()=>(function(e={}){return Y`<svg ${e7(e)} aria-hidden="false" width="18" height="18" viewBox="0 0 18 18">${rM}</svg>`})()]])}
			</div>
			<div class="discord-message-content">
				<span>
					<slot></slot>
					<span class="discord-message-timestamp">${this.timestamp}</span>
				</span>
				<slot name="reactions"></slot>
				<slot name="thread"></slot>
			</div>`}constructor(){super(...arguments),rj(this,x)}static{rj(t,l)}},t})();var rI=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},r$=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rN=(()=>{let e,t,n,i,r,o=[ev("discord-tenor-video")],s=[],a=em,l=[],h=[],u=[],d=[],f=[],p=[];return class extends a{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;n=[ex()],i=[ex({type:Number})],r=[ex({type:Number})],rI(this,null,n,{kind:"accessor",name:"url",static:!1,private:!1,access:{has:e=>"url"in e,get:e=>e.url,set:(e,t)=>{e.url=t}},metadata:c},l,h),rI(this,null,i,{kind:"accessor",name:"height",static:!1,private:!1,access:{has:e=>"height"in e,get:e=>e.height,set:(e,t)=>{e.height=t}},metadata:c},u,d),rI(this,null,r,{kind:"accessor",name:"width",static:!1,private:!1,access:{has:e=>"width"in e,get:e=>e.width,set:(e,t)=>{e.width=t}},metadata:c},f,p),rI(null,e={value:t},o,{kind:"class",name:t.name,metadata:c},null,s),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			color: #dcddde;
			display: flex;
			font-size: 13px;
			line-height: 150%;
			margin-bottom: 8px;
			margin-top: 8px;
		}

		.discord-tenor-video-wrapper {
			max-width: 169px;
			width: 100%;
			cursor: pointer;
			display: block;
			position: relative;
			-webkit-user-select: text;
			-moz-user-select: text;
			user-select: text;
			overflow: hidden;
			border-radius: 3px;
		}

		.discord-tenor-video {
			-webkit-box-align: center;
			-webkit-box-pack: center;
			align-items: center;
			border-radius: 0;
			cursor: pointer;
			display: flex;
			height: 100%;
			justify-content: center;
			max-height: 100%;
			width: 100%;
			left: 0px;
			top: 0px;
		}

		.discord-tenor-video-original-link {
			position: absolute;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
			z-index: 1;
		}

		.discord-tenor-video-image-accessory {
			position: absolute;
			top: 6px;
			left: 6px;
			z-index: 3;
		}

		.discord-tenor-video-gif-tag {
			background-image: url('data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiBoZWlnaHQ9IjIyIiB2aWV3Qm94PSIwIDAgMjkgMjIiIHdpZHRoPSIyOSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PGNsaXBQYXRoIGlkPSJhIj48cGF0aCBkPSJtMCAwaDI5djIyaC0yOXoiLz48L2NsaXBQYXRoPjxnIGNsaXAtcGF0aD0idXJsKCNhKSI+PHBhdGggZD0ibTI2IDBoLTIzYy0xLjY1Njg1IDAtMyAxLjM0MzE1LTMgM3YxNmMwIDEuNjU2OSAxLjM0MzE1IDMgMyAzaDIzYzEuNjU2OSAwIDMtMS4zNDMxIDMtM3YtMTZjMC0xLjY1Njg1LTEuMzQzMS0zLTMtM3oiIGZpbGw9IiMyMDIyMjUiIGZpbGwtb3BhY2l0eT0iLjgiLz48ZyBmaWxsPSIjZmZmIj48cGF0aCBkPSJtOC4wMTcyNSAxNi4yMDU0Yy0uODQxIDAtMS41ODUzNC0uMjE3NS0yLjIzMy0uNjUyNS0uNjQ3NjctLjQzNS0xLjE1MDM0LTEuMDQ0LTEuNTA4LTEuODI3LS4zNTc2Ny0uNzkyNi0uNTM2NS0xLjcwMTMtLjUzNjUtMi43MjYgMC0xLjAxNDk3LjE4ODUtMS45MTM5Ny41NjU1LTIuNjk2OTcuMzg2NjYtLjc4My45NDI1LTEuMzk2ODMgMS42Njc1LTEuODQxNS43MzQ2Ni0uNDQ0NjYgMS42MDk1LS42NjcgMi42MjQ1LS42NjcuODYwMzMgMCAxLjYyODg1LjE4MzY3IDIuMzA1NDUuNTUxLjY4NjQuMzY3MzQgMS4yMDM1Ljg4NDUgMS41NTE1IDEuNTUxNWwtMS42Mzg1IDEuMTc0NWMtLjQ5My0uOTA4NjYtMS4yMjc2Mi0xLjM2My0yLjIwMzk1LTEuMzYzLS44ODkzNCAwLTEuNTcwODQuMjktMi4wNDQ1Ljg3LS40NzM2Ny41NzAzNC0uNzEwNSAxLjM3NzUtLjcxMDUgMi40MjE0NyAwIDEuMDUzNy4yMzY4MyAxLjg2NTcuNzEwNSAyLjQzNi40NzM2Ni41NzA0IDEuMTU1MTYuODU1NSAyLjA0NDUuODU1NS4zOTYzMyAwIC43NTg4My0uMDcyNSAxLjA4NzUtLjIxNzUuMzM4MzUtLjE1NDYuNTk5MzUtLjM2MjUuNzgyOTUtLjYyMzV2LTEuMjQ3aC0yLjMwNTQ1di0xLjg4NWg0LjM2NDQ1djUuNjg0aC0xLjcxMWwtLjI3NTUtLjk1N2MtLjU3MDI5Ljc3MzQtMS40MTYxMiAxLjE2LTIuNTM3NDUgMS4xNnoiLz48cGF0aCBkPSJtMTYuNTQ0NCAxNi4wMDI0aC0yLjExN3YtMTAuMDA0OTdoMi4xMTd6Ii8+PHBhdGggZD0ibTIwLjY5MzMgMTYuMDAyNGgtMi4xMTd2LTEwLjAwNDk3aDYuNjg0NXYxLjkxNGgtNC41Njc1djIuMzc3OTdoMy43MTJ2MS45MTRoLTMuNzEyeiIvPjwvZz48L2c+PC9zdmc+');
			width: 29px;
			height: 22px;
		}
	`;#P=r$(this,l,void 0);get url(){return this.#P}set url(e){this.#P=e}#ez=(r$(this,h),r$(this,u,void 0));get height(){return this.#ez}set height(e){this.#ez=e}#eM=(r$(this,d),r$(this,f,void 0));get width(){return this.#eM}set width(e){this.#eM=e}render(){return Y`
			<div class="discord-tenor-video-wrapper" height=${eH(this.height)} width=${eH(this.width)}>
				<a target="_blank" class="discord-tenor-video-original-link" href=${eH(this.url)}> </a>
				<video
					autoplay
					muted
					loop
					preload="auto"
					src=${eH(this.url)}
					class="discord-tenor-video"
					height=${eH(this.height)}
					width=${eH(this.width)}
				></video>
				<div class="discord-tenor-video-image-accessory">
					<div class="discord-tenor-video-gif-tag"></div>
				</div>
			</div>
		`}constructor(){super(...arguments),r$(this,p)}static{r$(t,s)}},t})();var rL=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rD=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rH=(()=>{let e,t,n,i,r,o=[ev("discord-thread")],s=[],a=em,l=[],h=[],u=[],d=[],f=[],p=[];return class extends a{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],rL(this,null,n,{kind:"accessor",name:"name",static:!1,private:!1,access:{has:e=>"name"in e,get:e=>e.name,set:(e,t)=>{e.name=t}},metadata:c},l,h),rL(this,null,i,{kind:"accessor",name:"cta",static:!1,private:!1,access:{has:e=>"cta"in e,get:e=>e.cta,set:(e,t)=>{e.cta=t}},metadata:c},u,d),rL(this,null,r,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},f,p),rL(null,e={value:t},o,{kind:"class",name:t.name,metadata:c},null,s),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			background-color: #2f3136;
			border-radius: 4px;
			cursor: pointer;
			margin-top: 8px;
			max-width: 480px;
			min-width: 0;
			padding: 8px;
			display: inline-flex;
			width: fit-content;
			flex-direction: column;
		}

		:host([light-theme]) {
			background-color: #f2f3f5;
		}

		:host .discord-thread-top {
			display: flex;
		}

		:host .discord-thread-bottom {
			font-size: 0.875rem;
			line-height: 1.125rem;
			align-items: center;
			color: #b9bbbe;
			display: flex;
			margin-top: 2px;
			white-space: nowrap;
		}

		:host([light-theme]) .discord-thread-bottom {
			color: #4f5660;
		}

		:host .discord-thread-name {
			font-size: 0.875rem;
			font-weight: 600;
			line-height: 1.125rem;
			color: white;
			margin-right: 8px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		:host([light-theme]) .discord-thread-name {
			color: #060607;
		}

		:host .discord-thread-cta {
			color: #00aff4;
			flex-shrink: 0;
			font-size: 0.875rem;
			font-weight: 600;
			line-height: 1.125rem;
		}

		:host .discord-thread-cta:hover {
			text-decoration: underline;
		}

		.discord-thread:hover .discord-thread-cta {
			text-decoration: underline;
		}
	`;#v=rD(this,l,"Thread");get name(){return this.#v}set name(e){this.#v=e}#tf=(rD(this,h),rD(this,u,"See Thread"));get cta(){return this.#tf}set cta(e){this.#tf=e}#l=(rD(this,d),rD(this,f,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}render(){return Y`
			<div class="discord-thread-top">
				<span class="discord-thread-name">${this.name}</span>
				<span class="discord-thread-cta" aria-hidden="true"> ${this.cta} › </span>
			</div>
			<span class="discord-thread-bottom">
				<slot></slot>
			</span>
		`}constructor(){super(...arguments),rD(this,p)}static{rD(t,s)}},t})();var rR=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rB=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rV=(()=>{let e,t,n,i,r,o,s,a,l,h,u,d,f=[ev("discord-thread-message")],p=[],m=em,g=[],v=[],b=[],y=[],x=[],w=[],k=[],_=[],z=[],M=[],S=[],C=[],T=[],E=[],A=[],O=[],j=[],P=[],I=[],$=[];return class extends m{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(m[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[ex()],o=[ex({type:Boolean})],s=[ex({type:Boolean})],a=[ex({type:Boolean})],l=[ex({type:Boolean})],h=[ex({attribute:"role-color"})],u=[ex({attribute:"relative-timestamp"})],d=[e$({context:tR}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],rR(this,null,n,{kind:"accessor",name:"profile",static:!1,private:!1,access:{has:e=>"profile"in e,get:e=>e.profile,set:(e,t)=>{e.profile=t}},metadata:c},g,v),rR(this,null,i,{kind:"accessor",name:"author",static:!1,private:!1,access:{has:e=>"author"in e,get:e=>e.author,set:(e,t)=>{e.author=t}},metadata:c},b,y),rR(this,null,r,{kind:"accessor",name:"avatar",static:!1,private:!1,access:{has:e=>"avatar"in e,get:e=>e.avatar,set:(e,t)=>{e.avatar=t}},metadata:c},x,w),rR(this,null,o,{kind:"accessor",name:"bot",static:!1,private:!1,access:{has:e=>"bot"in e,get:e=>e.bot,set:(e,t)=>{e.bot=t}},metadata:c},k,_),rR(this,null,s,{kind:"accessor",name:"server",static:!1,private:!1,access:{has:e=>"server"in e,get:e=>e.server,set:(e,t)=>{e.server=t}},metadata:c},z,M),rR(this,null,a,{kind:"accessor",name:"verified",static:!1,private:!1,access:{has:e=>"verified"in e,get:e=>e.verified,set:(e,t)=>{e.verified=t}},metadata:c},S,C),rR(this,null,l,{kind:"accessor",name:"edited",static:!1,private:!1,access:{has:e=>"edited"in e,get:e=>e.edited,set:(e,t)=>{e.edited=t}},metadata:c},T,E),rR(this,null,h,{kind:"accessor",name:"roleColor",static:!1,private:!1,access:{has:e=>"roleColor"in e,get:e=>e.roleColor,set:(e,t)=>{e.roleColor=t}},metadata:c},A,O),rR(this,null,u,{kind:"accessor",name:"relativeTimestamp",static:!1,private:!1,access:{has:e=>"relativeTimestamp"in e,get:e=>e.relativeTimestamp,set:(e,t)=>{e.relativeTimestamp=t}},metadata:c},j,P),rR(this,null,d,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},I,$),rR(null,e={value:t},f,{kind:"class",name:t.name,metadata:c},null,p),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=c`
		:host {
			height: 18px;
			min-width: 0;
			display: flex;
			align-items: center;
			font-size: 0.875rem;
			line-height: 1.125rem;
		}

		:host .discord-thread-message-avatar {
			margin-right: 8px;
			flex: 0 0 auto;
			width: 16px;
			height: 16px;
			border-radius: 50%;
			user-select: none;
		}

		:host .discord-thread-message-username {
			flex-shrink: 0;
			font-size: inherit;
			line-height: inherit;
			margin-right: 0.25rem;
			opacity: 0.64;
			color: white;
			display: inline;
			vertical-align: baseline;
			position: relative;
			overflow: hidden;
		}

		:host([light-theme]) .discord-thread-message-username {
			color: #060607;
		}

		:host .discord-application-tag {
			background-color: #5865f2;
			color: #fff;
			font-size: 0.65em;
			margin-right: 5px;
			border-radius: 3px;
			line-height: 100%;
			text-transform: uppercase;
			display: flex;
			align-items: center;
			height: 0.9375rem;
			padding: 0 0.275rem;
			margin-top: 0.075em;
			border-radius: 0.1875rem;
		}

		:host .discord-application-tag-verified {
			display: inline-block;
			width: 0.9375rem;
			height: 0.9375rem;
			margin-left: -0.25rem;
		}

		:host .discord-thread-message-content {
			display: flex;
			align-items: baseline;
		}

		:host .discord-message-edited {
			color: #72767d;
			font-size: 10px;
			margin-left: 5px;
		}

		:host .discord-thread-message-timestamp {
			color: #72767d;
			flex-shrink: 0;
			margin-left: 8px;
			font-size: 0.875rem;
			line-height: 1.125rem;
		}

		:host([light-theme]) .discord-thread-message-timestamp,
		:host([light-theme]) .discord-message-edited {
			color: #747f8d;
		}
	`;#D=rB(this,g,void 0);get profile(){return this.#D}set profile(e){this.#D=e}#w=(rB(this,v),rB(this,b,"User"));get author(){return this.#w}set author(e){this.#w=e}#H=(rB(this,y),rB(this,x,void 0));get avatar(){return this.#H}set avatar(e){this.#H=e}#k=(rB(this,w),rB(this,k,!1));get bot(){return this.#k}set bot(e){this.#k=e}#_=(rB(this,_),rB(this,z,!1));get server(){return this.#_}set server(e){this.#_=e}#x=(rB(this,M),rB(this,S,!1));get verified(){return this.#x}set verified(e){this.#x=e}#R=(rB(this,C),rB(this,T,!1));get edited(){return this.#R}set edited(e){this.#R=e}#S=(rB(this,E),rB(this,A,void 0));get roleColor(){return this.#S}set roleColor(e){this.#S=e}#tp=(rB(this,O),rB(this,j,"1m ago"));get relativeTimestamp(){return this.#tp}set relativeTimestamp(e){this.#tp=e}#l=(rB(this,P),rB(this,I,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}resolveAvatar(e){return tk[e]??e??tk.default}render(){let e={author:this.author,bot:this.bot,verified:this.verified,server:this.server,roleColor:this.roleColor},t=Reflect.get(t_,this.profile)??{},n={...e,...t,avatar:this.resolveAvatar(t.avatar??this.avatar)};return Y`<img src=${eH(n.avatar)} class="discord-thread-message-avatar" alt=${eH(n.author)} />
			${eK(n.bot&&!n.server,()=>Y`<span class="discord-application-tag"> ${n.verified?nt():null} App </span>`)}
			${eK(n.server&&!n.bot,()=>Y`<span class="discord-application-tag">Server</span>`)}
			<span class="discord-thread-message-username" style=${na({color:n.roleColor})}> ${n.author} </span>
			<div class="discord-thread-message-content">
				<slot></slot>
				${eK(this.edited,()=>Y`<span class="discord-message-edited">(edited)</span>`)}
			</div>
			<span class="discord-thread-message-timestamp">${this.relativeTimestamp}</span>`}constructor(){super(...arguments),rB(this,$)}static{rB(t,p)}},t})();var rF=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rU=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rW=(()=>{let e,t,n=[ev("discord-time")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;rF(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})}static styles=c`
		:host {
			white-space: nowrap;
			background-color: #ffffff0f;
			border-radius: 3px;
			padding: 0 2px;
		}
	`;render(){return Y`<slot></slot>`}static{rU(t,i)}},t})();var rq=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rJ=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rZ=(()=>{let e,t,n=[ev("discord-underlined")],i=[],r=em;return class extends r{static{t=this}static{let o="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;rq(null,e={value:t},n,{kind:"class",name:t.name,metadata:o},null,i),t=e.value,o&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o}),rJ(t,i)}render(){return Y`
			<u>
				<slot></slot>
			</u>
		`}},t})();var rY=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},rQ=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let rX=(()=>{let e,t,n=[ev("discord-unordered-list")],i=[],r=em,o=[],s=[];return class extends r{static{t=this}static{let a="function"==typeof Symbol&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;rY(this,null,[ex({type:Boolean,reflect:!0})],{kind:"accessor",name:"nested",static:!1,private:!1,access:{has:e=>"nested"in e,get:e=>e.nested,set:(e,t)=>{e.nested=t}},metadata:a},o,s),rY(null,e={value:t},n,{kind:"class",name:t.name,metadata:a},null,i),t=e.value,a&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})}static styles=c`
		:host > ul {
			list-style-image: initial;
			list-style: disc;
			list-style-position: outside;
			margin: 4px 0 0 16px;
			padding: 0px;
		}

		:host([nested]) > ul {
			list-style: circle;
		}
	`;#tm=rQ(this,o,!1);get nested(){return this.#tm}set nested(e){this.#tm=e}checkChildren(){if(!Array.from(this.children).every(e=>{let t=e.tagName.toLowerCase();return"discord-list-item"===t||"discord-unordered-list"===t||"discord-ordered-list"===t}))throw new nl("All direct children inside of a <discord-unordered-list> components must be one of <discord-unordered-list>, <discord-ordered-list>, or <discord-list-item>.")}willUpdate(){(this.parentElement?.tagName.toLowerCase()==="discord-unordered-list"||this.parentElement?.tagName.toLowerCase()==="discord-ordered-list")&&(this.nested=!0)}render(){return this.checkChildren(),Y`<ul>
			<slot></slot>
		</ul>`}constructor(){super(...arguments),rQ(this,s)}static{rQ(t,i)}},t})(),rG=Q`
	<path fill="currentColor" d="M4 6c0-1.1.9-2 2-2h3a1 1 0 0 0 0-2H6a4 4 0 0 0-4 4v3a1 1 0 0 0 2 0V6ZM4 18c0 1.1.9 2 2 2h3a1 1 0 1 1 0 2H6a4 4 0 0 1-4-4v-3a1 1 0 1 1 2 0v3ZM18 4a2 2 0 0 1 2 2v3a1 1 0 1 0 2 0V6a4 4 0 0 0-4-4h-3a1 1 0 1 0 0 2h3ZM20 18a2 2 0 0 1-2 2h-3a1 1 0 1 0 0 2h3a4 4 0 0 0 4-4v-3a1 1 0 1 0-2 0v3Z"></path>
`,rK=Q`
	<path fill="currentColor" d="M6 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H6ZM15 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3Z"></path>
`;var r0=function(e,t,n,i,r,o){function s(e){if(void 0!==e&&"function"!=typeof e)throw TypeError("Function expected");return e}for(var a,l=i.kind,c="getter"===l?"get":"setter"===l?"set":"value",h=!t&&e?i.static?e:e.prototype:null,u=t||(h?Object.getOwnPropertyDescriptor(h,i.name):{}),d=!1,f=n.length-1;f>=0;f--){var p={};for(var m in i)p[m]="access"===m?{}:i[m];for(var m in i.access)p.access[m]=i.access[m];p.addInitializer=function(e){if(d)throw TypeError("Cannot add initializers after decoration has completed");o.push(s(e||null))};var g=(0,n[f])("accessor"===l?{get:u.get,set:u.set}:u[c],p);if("accessor"===l){if(void 0===g)continue;if(null===g||"object"!=typeof g)throw TypeError("Object expected");(a=s(g.get))&&(u.get=a),(a=s(g.set))&&(u.set=a),(a=s(g.init))&&r.unshift(a)}else(a=s(g))&&("field"===l?r.unshift(a):u[c]=a)}h&&Object.defineProperty(h,i.name,u),d=!0},r1=function(e,t,n){for(var i=arguments.length>2,r=0;r<t.length;r++)n=i?t[r].call(e,n):t[r].call(e);return i?n:void 0};let r3=(()=>{let e,t,n,i,r,o=[ev("discord-video-attachment")],s=[],a=e8,l=[],h=[],u=[],d=[],f=[],p=[];return class extends a{static{t=this}static{let c="function"==typeof Symbol&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;n=[ex()],i=[ex()],r=[e$({context:tR,subscribe:!0}),ex({type:Boolean,reflect:!0,attribute:"light-theme"})],r0(this,null,n,{kind:"accessor",name:"href",static:!1,private:!1,access:{has:e=>"href"in e,get:e=>e.href,set:(e,t)=>{e.href=t}},metadata:c},l,h),r0(this,null,i,{kind:"accessor",name:"poster",static:!1,private:!1,access:{has:e=>"poster"in e,get:e=>e.poster,set:(e,t)=>{e.poster=t}},metadata:c},u,d),r0(this,null,r,{kind:"accessor",name:"lightTheme",static:!1,private:!1,access:{has:e=>"lightTheme"in e,get:e=>e.lightTheme,set:(e,t)=>{e.lightTheme=t}},metadata:c},f,p),r0(null,e={value:t},o,{kind:"class",name:t.name,metadata:c},null,s),t=e.value,c&&Object.defineProperty(t,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:c})}static styles=[e5,e4,e0,c`
			:host {
				display: grid;
				height: -moz-fit-content;
				height: fit-content;
				grid-auto-flow: row;
				grid-row-gap: 0.25rem;
				grid-template-columns: repeat(auto-fill, minmax(100%, 1fr));
				text-indent: 0;
				min-height: 0;
				min-width: 0;
				padding-top: 0.125rem;
				padding-bottom: 0.125rem;
				position: relative;

				--seek-before-width: 0%;
				--buffered-width: 0%;
				--volume-slider-opacity: 0;
			}

			:host .discord-button-download-attachment {
				top: 5px !important;
				right: 8px !important;
			}

			.discord-video-attachment-one-by-one-grid {
				max-width: 100%;
				border-radius: 8px;
				overflow: hidden;
				display: inline-block;
				width: -moz-fit-content;
				width: fit-content;
				max-height: 350px;
			}

			.discord-media-attachment-mosaic-item-media {
				overflow: hidden;
				align-items: start;
				justify-self: auto !important;
			}

			.discord-video-attachment-image-wrapper {
				display: block;
				max-height: inherit;
				margin: auto;
				width: 550px;
				height: 100%;
				flex: auto;
				position: relative;
				-webkit-user-select: text;
				-moz-user-select: text;
				user-select: text;
				overflow: hidden;
				border-radius: 3px;
			}

			.discord-video-attachment-loading-overlay {
				aspect-ratio: 1.74603 / 1;
				width: 100%;
				height: 100%;
			}

			.discord-video-attachment-wrapper {
				height: 100%;
				width: 100%;
				max-height: inherit;
				position: relative;
				overflow: hidden;
				border-radius: 3px;
				color: hsl(0 calc(1 * 0%) 100% / 1);
				-webkit-user-select: none;
				-moz-user-select: none;
				user-select: none;
				background-color: hsl(225 calc(1 * 6.3%) 12.5% / 1);
			}

			.discord-video-attachment-wrapper-light-theme.discord-video-attachment-wrapper {
				background-color: hsl(0 calc(1 * 0%) 97.6% / 1);
			}

			.discord-video-attachment-video-container {
				width: 100%;
				height: 100%;
				max-height: inherit;
				object-fit: cover;
				position: relative;
				display: block;
				-o-object-fit: cover;
				border-radius: 3px;
			}

			.discord-video-attachment-video-container::-webkit-media-controls-enclosure {
				display: none !important;
			}

			.discord-video-attachment-video-controls {
				position: absolute;
				left: 0;
				right: 0;
				bottom: -10px;
				padding-bottom: 10px;
				width: 100%;
				display: flex;
				align-items: center;
				background-color: hsl(0 calc(1 * 0%) 0% / 0.6);
				height: 32px;
			}

			.discord-video-attachment-video-button {
				margin-right: 8px;
			}

			.discord-video-attachment-control-icon {
				display: block;
				width: 24px;
				height: 24px;
				padding: 4px;
				cursor: pointer;
				flex: 0 0 auto;
				opacity: 0.6;
			}

			.discord-video-attachment-duration-time-wrapper {
				flex: 0 0 auto;
				margin: 4px;
				height: 12px;
			}

			.discord-video-attachment-duration-time-display {
				font-weight: 500;
				display: inline-block;
				font-family:
					'gg mono', 'Source Code Pro', Consolas, 'Andale Mono WT', 'Andale Mono', 'Lucida Console', 'Lucida Sans Typewriter',
					'DejaVu Sans Mono', 'Bitstream Vera Sans Mono', 'Liberation Mono', 'Nimbus Mono L', Monaco, 'Courier New', Courier, monospace;
				font-size: 12px;
				line-height: 12px;
				vertical-align: text-top;
			}

			.discord-video-attachment-duration-time-separator {
				margin: 0 2px;
			}

			.discord-video-attachment-full-screen-button {
				cursor: pointer;
				margin-right: 8px;
				width: auto;
				background: transparent;
				color: currentColor;
				border: 0;
				padding: 0;
				margin: 0;
				position: relative;
				display: flex;
				justify-content: center;
				align-items: center;
				box-sizing: border-box;
				border-radius: 3px;
				font-size: 14px;
				font-weight: 500;
				line-height: 16px;
				-webkit-user-select: none;
				-moz-user-select: none;
				user-select: none;
			}

			.discord-video-attachment-play-pause-pop {
				opacity: 0;
				transform: scale(2.5) translateZ(0px);
				position: absolute;
				top: 50%;
				left: 50%;
				margin-left: -23px;
				margin-top: -23px;
				padding: 12px;
				width: 24px;
				height: 24px;
				background-color: hsl(0 calc(1 * 0%) 0% / 0.6);
				color: hsl(0 calc(1 * 0%) 100% / 1);
				border-radius: 50%;
				pointer-events: none;
			}

			.discord-video-attachment-play-pause-pop-icon {
				width: 24px;
				height: 24px;
				display: block;
			}

			.discord-video-attachment-horizontal {
				width: 100%;
				display: flex;
				align-self: stretch;
			}

			.discord-video-attachment-media-bar-interaction {
				position: relative;
				flex: 1 1 auto;
				align-self: stretch;
				display: flex;
				align-items: center;
				cursor: pointer;
				margin: 0 7px;
			}

			@keyframes playPausePopIconKeyframes {
				0% {
					opacity: 0;
				}
				100% {
					opacity: 0;
				}
			}

			.discord-video-attachment-overlay-content-hidden {
				animation: playPausePopIconKeyframes 0.2s ease-in-out infinite;
			}
		`];#f=r1(this,l,void 0);get href(){return this.#f}set href(e){this.#f=e}#tg=(r1(this,h),r1(this,u,void 0));get poster(){return this.#tg}set poster(e){this.#tg=e}#l=(r1(this,d),r1(this,f,!1));get lightTheme(){return this.#l}set lightTheme(e){this.#l=e}playPausePopAnimationContainerRef=(r1(this,p),eY());async handleFullScreenClicked(){this.mediaComponentRef.value&&await this.mediaComponentRef.value.requestFullscreen()}handleHasStartedPlayingOrHasPaused(){this.playPausePopAnimationContainerRef.value&&this.playPausePopAnimationContainerRef.value.classList.add("discord-video-attachment-overlay-content-hidden"),globalThis.setTimeout(()=>{this.playPausePopAnimationContainerRef.value&&this.playPausePopAnimationContainerRef.value.classList.remove("discord-video-attachment-overlay-content-hidden")},200)}render(){return Y`<div class="discord-media-attachment-non-visual-media-item-container">
			<div class="discord-video-attachment-one-by-one-grid">
				<div class="discord-media-attachment-mosaic-item-media">
					<div class="discord-video-attachment-image-wrapper">
						<div class="discord-video-attachment-loading-overlay">
							<div
								class=${eD({"discord-video-attachment-wrapper":!0,"discord-video-attachment-wrapper-light-theme":this.lightTheme})}
							>
								<video
									${eG(this.mediaComponentRef)}
									class="discord-video-attachment-video-container"
									playsinline
									height="315"
									preload="metadata"
									width="550"
									role="button"
									poster=${eH(this.poster)}
									@play=${this.handleHasStartedPlayingOrHasPaused}
									@pause=${this.handleHasStartedPlayingOrHasPaused}
									@progress=${this.displayBufferedAmount}
									@click=${this.handleClickPlayPauseIcon}
									@ended=${this.handleEnded}
								>
									<source src=${eH(this.href)} />
								</video>
								<div class="discord-video-attachment-video-controls">
									<div class="discord-media-attachment-controls" style="transform: translateY(0%)">
										<div
											class="discord-media-attachment-video-button"
											tabindex="0"
											aria-label="${this.isPlaying?"Pause":"Play"}"
											role="button"
											@click=${this.handleClickPlayPauseIcon}
											@keydown=${this.handleSpaceToPlayPause}
										>
											${eK(this.hasEnded,()=>t0({class:"discord-media-attachment-control-icon"}),()=>eK(this.isPlaying,()=>tQ({class:"discord-media-attachment-control-icon"}),()=>tG({class:"discord-media-attachment-control-icon"})))}
										</div>
										<div class="discord-media-attachment-duration-time-wrapper">
											<span role="status" class="discord-media-attachment-duration-time-display"
												>${this.currentPlaybackPosition}</span
											>
											<span
												role="separator"
												class="discord-media-attachment-duration-time-display discord-media-attachment-duration-time-separator"
												>/</span
											>
											<span class="discord-media-attachment-duration-time-display">${this.totalMediaDuration}</span>
										</div>
										<div class="discord-media-attachment-horizontal">
											<div class="discord-media-attachment-media-bar-interaction">
												<input
													type="range"
													${eG(this.seekSliderRef)}
													class="discord-media-attachment-playback-control"
													@input=${this.handleSeekSliderInput}
													@change=${this.handleSeekSliderChange}
													max="100"
													value="0"
												/>
											</div>
										</div>
										<div class="discord-media-attachment-flex">
											<div class="discord-media-attachment-flex-container">
												<div ${eG(this.volumeControlRef)} class="discord-media-attachment-button-slider">
													<div
														class="discord-media-attachment-volume-vertical"
														@mouseenter=${this.handleVolumeVerticalEnter}
														@mouseleave=${this.handleVolumeVerticalLeave}
													>
														<input
															${eG(this.volumeControlInputRef)}
															type="range"
															class="discord-media-attachment-volume-slider"
															@input=${this.handleVolumeSliderInput}
															max="100"
															value="100"
														/>
													</div>
												</div>
												<button
													aria-label="Control volume"
													type="button"
													class="discord-media-attachment-button"
													@focus=${this.handleVolumeVerticalFocus}
													@blur=${this.handleVolumeVerticalBlur}
													@mouseover=${this.handleVolumeVerticalEnter}
													@mouseout=${this.handleVolumeVerticalLeave}
													@click=${this.handleClickMuteIcon}
												>
													<div class="discord-media-attachment-button-content">
														${eK(0===this.currentVolume||this.isMuted,()=>t2({class:"discord-media-attachment-button-control-icon"}),()=>eK(this.currentVolume<=.5,()=>t4({class:"discord-media-attachment-button-control-icon"}),()=>t3({class:"discord-media-attachment-button-control-icon"})))}
													</div>
												</button>
											</div>
										</div>
										<div>
											<button
												aria-label="Full screen"
												type="button"
												class="discord-media-attachment-button"
												@click=${this.handleFullScreenClicked}
											>
												<div class="discord-media-attachment-button-content">
													${function(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="24" height="24" fill="none" viewBox="0 0 24 24">${rG}</svg>`}({class:"discord-media-attachment-button-control-icon"})}
												</div>
											</button>
										</div>
									</div>
								</div>
								<div class="discord-video-attachment-play-pause-pop">
									${function(e={}){return Y`<svg ${e7(e)} aria-hidden="true" role="img" width="16" height="16" fill="none" viewBox="0 0 24 24">${rK}</svg>`}({class:"discord-video-attachment-play-pause-pop-icon"})}
								</div>
								<div ${eG(this.playPausePopAnimationContainerRef)}></div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="discord-button-download-attachment">
				<a
					class="discord-link-download-attachment"
					aria-label="Download"
					href="${eH(this.href)}"
					rel="noreferrer noopener"
					target="_blank"
					role="button"
					tabindex="0"
				>
					${tZ()}
				</a>
			</div>
		</div>`}static{r1(t,s)}},t})(),r8=new Set(["children","localName","ref","style","className"]),r4=new WeakMap,r5=(e,t,n,i,r)=>{let o,s;let a=r?.[t];void 0===a?(e[t]=n,null==n&&t in HTMLElement.prototype&&e.removeAttribute(t)):n!==i&&(void 0===(o=r4.get(e))&&r4.set(e,o=new Map),s=o.get(a),void 0!==n?void 0===s?(o.set(a,s={handleEvent:n}),e.addEventListener(a,s)):s.handleEvent=n:void 0!==s&&(o.delete(a),e.removeEventListener(a,s)))},r2=({react:e,tagName:t,elementClass:n,events:i,displayName:r})=>{let o=new Set(Object.keys(i??{})),s=e.forwardRef((r,s)=>{let a=e.useRef(new Map),l=e.useRef(null),c={},h={};for(let[e,t]of Object.entries(r))r8.has(e)?c["className"===e?"class":e]=t:o.has(e)||e in n.prototype?h[e]=t:c[e]=t;return e.useLayoutEffect(()=>{if(null===l.current)return;let e=new Map;for(let t in h)r5(l.current,t,r[t],a.current.get(t),i),a.current.delete(t),e.set(t,r[t]);for(let[e,t]of a.current)r5(l.current,e,void 0,t,i);a.current=e}),e.useLayoutEffect(()=>{l.current?.removeAttribute("defer-hydration")},[]),c.suppressHydrationWarning=!0,e.createElement(t,{...c,ref:e.useCallback(e=>{l.current=e,"function"==typeof s?s(e):null!==s&&(s.current=e)},[s])})});return s.displayName=r??n.name,s};var r7=n(75271);function r6(e,t){return r2({tagName:e,elementClass:t,react:r7})}(0,Object.defineProperty)(r6,"name",{value:"createReactComponent",configurable:!0});var r9=r6("discord-action-row",eM),oe=r6("discord-attachments",eT),ot=r6("discord-audio-attachment",t9);r6("discord-author-info",nw);var on=r6("discord-bold",nz),oi=r6("discord-button",nT);r6("discord-code",nO),r6("discord-command",nJ),r6("discord-custom-emoji",nQ);var or=r6("discord-embed",nK),oo=r6("discord-embed-description",n3),os=r6("discord-embed-field",n5),oa=r6("discord-embed-fields",n6),ol=r6("discord-embed-footer",it),oc=r6("discord-file-attachment",is);r6("discord-header",ih);var oh=r6("discord-image-attachment",ip);r6("discord-input-text",iv),r6("discord-invite",i_);var ou=r6("discord-italic",iS),od=r6("discord-link",tq);r6("discord-list-item",iE),r6("discord-mention",iL);var of=r6("discord-message",iB),op=r6("discord-messages",tF);r6("discord-modal",iq),r6("discord-ordered-list",iY),r6("discord-poll",i3),r6("discord-poll-answer",i5),r6("discord-pre",i6),r6("discord-quote",rt),r6("discord-reaction",rr),r6("discord-reactions",ra),r6("discord-reply",nH),r6("discord-spoiler",rh),r6("discord-string-select-menu",rf),r6("discord-string-select-menu-option",rg),r6("discord-subscript",ry),r6("discord-system-message",rP),r6("discord-tenor-video",rN),r6("discord-thread",rH),r6("discord-thread-message",rV),r6("discord-time",rW);var om=r6("discord-underlined",rZ);r6("discord-unordered-list",rX),r6("discord-verified-author-tag",nr);var og=r6("discord-video-attachment",r3)},52778:function(e,t,n){"use strict";n.d(t,{WR:function(){return y},A1:function(){return v}});var i,r,o,s,a,l,c,h,u=n(45929),d=n(12981),f=n(70584),p=n(1973),m=e=>{var t=e.theme,n=e.settings,i=void 0===n?{}:n,r=e.styles,o={".cm-gutters":{}},s={};i.background&&(s.backgroundColor=i.background),i.backgroundImage&&(s.backgroundImage=i.backgroundImage),i.foreground&&(s.color=i.foreground),i.fontSize&&(s.fontSize=i.fontSize),(i.background||i.foreground)&&(o["&"]=s),i.fontFamily&&(o["&.cm-editor .cm-scroller"]={fontFamily:i.fontFamily}),i.gutterBackground&&(o[".cm-gutters"].backgroundColor=i.gutterBackground),i.gutterForeground&&(o[".cm-gutters"].color=i.gutterForeground),i.gutterBorder&&(o[".cm-gutters"].borderRightColor=i.gutterBorder),i.caret&&(o[".cm-content"]={caretColor:i.caret},o[".cm-cursor, .cm-dropCursor"]={borderLeftColor:i.caret});var a={};i.gutterActiveForeground&&(a.color=i.gutterActiveForeground),i.lineHighlight&&(o[".cm-activeLine"]={backgroundColor:i.lineHighlight},a.backgroundColor=i.lineHighlight),o[".cm-activeLineGutter"]=a,i.selection&&(o["&.cm-focused .cm-selectionBackground, & .cm-line::selection, & .cm-selectionLayer .cm-selectionBackground, .cm-content ::selection"]={background:i.selection+" !important"}),i.selectionMatch&&(o["& .cm-selectionMatch"]={backgroundColor:i.selectionMatch});var l=f.tk.theme(o,{dark:"dark"===t}),c=p.Qf.define(void 0===r?[]:r);return[l,(0,p.nF)(c)]},g=[{tag:[d.pJ.standard(d.pJ.tagName),d.pJ.tagName],color:"#116329"},{tag:[d.pJ.comment,d.pJ.bracket],color:"#6a737d"},{tag:[d.pJ.className,d.pJ.propertyName],color:"#6f42c1"},{tag:[d.pJ.variableName,d.pJ.attributeName,d.pJ.number,d.pJ.operator],color:"#005cc5"},{tag:[d.pJ.keyword,d.pJ.typeName,d.pJ.typeOperator,d.pJ.typeName],color:"#d73a49"},{tag:[d.pJ.string,d.pJ.meta,d.pJ.regexp],color:"#032f62"},{tag:[d.pJ.name,d.pJ.quote],color:"#22863a"},{tag:[d.pJ.heading,d.pJ.strong],color:"#24292e",fontWeight:"bold"},{tag:[d.pJ.emphasis],color:"#24292e",fontStyle:"italic"},{tag:[d.pJ.deleted],color:"#b31d28",backgroundColor:"ffeef0"},{tag:[d.pJ.atom,d.pJ.bool,d.pJ.special(d.pJ.variableName)],color:"#e36209"},{tag:[d.pJ.url,d.pJ.escape,d.pJ.regexp,d.pJ.link],color:"#032f62"},{tag:d.pJ.link,textDecoration:"underline"},{tag:d.pJ.strikethrough,textDecoration:"line-through"},{tag:d.pJ.invalid,color:"#cb2431"}],v=(r=(i={}).theme,o=i.settings,s=i.styles,m({theme:void 0===r?"light":r,settings:(0,u.Z)({},{background:"#fff",foreground:"#24292e",selection:"#BBDFFF",selectionMatch:"#BBDFFF",gutterBackground:"#fff",gutterForeground:"#6e7781"},void 0===o?{}:o),styles:[...g,...void 0===s?[]:s]})),b=[{tag:[d.pJ.standard(d.pJ.tagName),d.pJ.tagName],color:"#7ee787"},{tag:[d.pJ.comment,d.pJ.bracket],color:"#8b949e"},{tag:[d.pJ.className,d.pJ.propertyName],color:"#d2a8ff"},{tag:[d.pJ.variableName,d.pJ.attributeName,d.pJ.number,d.pJ.operator],color:"#79c0ff"},{tag:[d.pJ.keyword,d.pJ.typeName,d.pJ.typeOperator,d.pJ.typeName],color:"#ff7b72"},{tag:[d.pJ.string,d.pJ.meta,d.pJ.regexp],color:"#a5d6ff"},{tag:[d.pJ.name,d.pJ.quote],color:"#7ee787"},{tag:[d.pJ.heading,d.pJ.strong],color:"#d2a8ff",fontWeight:"bold"},{tag:[d.pJ.emphasis],color:"#d2a8ff",fontStyle:"italic"},{tag:[d.pJ.deleted],color:"#ffdcd7",backgroundColor:"ffeef0"},{tag:[d.pJ.atom,d.pJ.bool,d.pJ.special(d.pJ.variableName)],color:"#ffab70"},{tag:d.pJ.link,textDecoration:"underline"},{tag:d.pJ.strikethrough,textDecoration:"line-through"},{tag:d.pJ.invalid,color:"#f97583"}],y=(l=(a={}).theme,c=a.settings,h=a.styles,m({theme:void 0===l?"dark":l,settings:(0,u.Z)({},{background:"#0d1117",foreground:"#c9d1d9",caret:"#c9d1d9",selection:"#003d73",selectionMatch:"#003d73",lineHighlight:"#36334280"},void 0===c?{}:c),styles:[...b,...void 0===h?[]:h]}))},47857:function(e,t,n){"use strict";n.d(t,{ZP:function(){return nQ}});var i=n(45929),r=n(71131),o=n(75271),s=n(47253),a=n(70584),l=n(1973),c=n(98495);function h(e,t){return({state:n,dispatch:i})=>{if(n.readOnly)return!1;let r=e(t,n);return!!r&&(i(n.update(r)),!0)}}let u=h(function(e,t,n=t.selection.ranges){let i=[],r=-1;r:for(let{from:e,to:o}of n){let n=i.length,s=1e9,a;for(let n=e;n<=o;){let l=t.doc.lineAt(n);if(void 0==a&&!(a=p(t,l.from).line))continue r;if(l.from>r&&(e==o||o>l.from)){r=l.from;let e=/^\s*/.exec(l.text)[0].length,t=e==l.length,n=l.text.slice(e,e+a.length)==a?e:-1;e<l.text.length&&e<s&&(s=e),i.push({line:l,comment:n,token:a,indent:e,empty:t,single:!1})}n=l.to+1}if(s<1e9)for(let e=n;e<i.length;e++)i[e].indent<i[e].line.text.length&&(i[e].indent=s);i.length==n+1&&(i[n].single=!0)}if(2!=e&&i.some(e=>e.comment<0&&(!e.empty||e.single))){let e=[];for(let{line:t,token:n,indent:r,empty:o,single:s}of i)(s||!o)&&e.push({from:t.from+r,insert:n+" "});let n=t.changes(e);return{changes:n,selection:t.selection.map(n,1)}}if(1!=e&&i.some(e=>e.comment>=0)){let e=[];for(let{line:t,comment:n,token:r}of i)if(n>=0){let i=t.from+n,o=i+r.length;" "==t.text[o-t.from]&&o++,e.push({from:i,to:o})}return{changes:e}}return null},0),d=h(m,0),f=h((e,t)=>m(e,t,function(e){let t=[];for(let n of e.selection.ranges){let i=e.doc.lineAt(n.from),r=n.to<=i.to?i:e.doc.lineAt(n.to);r.from>i.from&&r.from==n.to&&(r=n.to==i.to+1?i:e.doc.lineAt(n.to-1));let o=t.length-1;o>=0&&t[o].to>i.from?t[o].to=r.to:t.push({from:i.from+/^\s*/.exec(i.text)[0].length,to:r.to})}return t}(t)),0);function p(e,t){let n=e.languageDataAt("commentTokens",t,1);return n.length?n[0]:{}}function m(e,t,n=t.selection.ranges){let i=n.map(e=>p(t,e.from).block);if(!i.every(e=>e))return null;let r=n.map((e,n)=>(function(e,{open:t,close:n},i,r){let o,s,a=e.sliceDoc(i-50,i),l=e.sliceDoc(r,r+50),c=/\s*$/.exec(a)[0].length,h=/^\s*/.exec(l)[0].length,u=a.length-c;if(a.slice(u-t.length,u)==t&&l.slice(h,h+n.length)==n)return{open:{pos:i-c,margin:c&&1},close:{pos:r+h,margin:h&&1}};r-i<=100?o=s=e.sliceDoc(i,r):(o=e.sliceDoc(i,i+50),s=e.sliceDoc(r-50,r));let d=/^\s*/.exec(o)[0].length,f=/\s*$/.exec(s)[0].length,p=s.length-f-n.length;return o.slice(d,d+t.length)==t&&s.slice(p,p+n.length)==n?{open:{pos:i+d+t.length,margin:/\s/.test(o.charAt(d+t.length))?1:0},close:{pos:r-f-n.length,margin:/\s/.test(s.charAt(p-1))?1:0}}:null})(t,i[n],e.from,e.to));if(2!=e&&!r.every(e=>e))return{changes:t.changes(n.map((e,t)=>r[t]?[]:[{from:e.from,insert:i[t].open+" "},{from:e.to,insert:" "+i[t].close}]))};if(1!=e&&r.some(e=>e)){let e=[];for(let t=0,n;t<r.length;t++)if(n=r[t]){let r=i[t],{open:o,close:s}=n;e.push({from:o.pos-r.open.length,to:o.pos+o.margin},{from:s.pos-s.margin,to:s.pos+r.close.length})}return{changes:e}}return null}let g=s.q6.define(),v=s.q6.define(),b=s.r$.define(),y=s.r$.define({combine:e=>(0,s.BO)(e,{minDepth:100,newGroupDelay:500,joinToEvent:(e,t)=>t},{minDepth:Math.max,newGroupDelay:Math.min,joinToEvent:(e,t)=>(n,i)=>e(n,i)||t(n,i)})}),x=s.QQ.define({create:()=>P.empty,update(e,t){let n=t.state.facet(y),i=t.annotation(g);if(i){let r=S.fromTransaction(t,i.selection),o=i.side,s=0==o?e.undone:e.done;return s=r?C(s,s.length,n.minDepth,r):A(s,t.startState.selection),new P(0==o?i.rest:s,0==o?s:i.rest)}let r=t.annotation(v);if(("full"==r||"before"==r)&&(e=e.isolate()),!1===t.annotation(s.YW.addToHistory))return t.changes.empty?e:e.addMapping(t.changes.desc);let o=S.fromTransaction(t),a=t.annotation(s.YW.time),l=t.annotation(s.YW.userEvent);return o?e=e.addChanges(o,a,l,n,t):t.selection&&(e=e.addSelection(t.startState.selection,a,l,n.newGroupDelay)),("full"==r||"after"==r)&&(e=e.isolate()),e},toJSON:e=>({done:e.done.map(e=>e.toJSON()),undone:e.undone.map(e=>e.toJSON())}),fromJSON:e=>new P(e.done.map(S.fromJSON),e.undone.map(S.fromJSON))});function w(e,t){return function({state:n,dispatch:i}){if(!t&&n.readOnly)return!1;let r=n.field(x,!1);if(!r)return!1;let o=r.pop(e,n,t);return!!o&&(i(o),!0)}}let k=w(0,!1),_=w(1,!1),z=w(0,!0),M=w(1,!0);class S{constructor(e,t,n,i,r){this.changes=e,this.effects=t,this.mapped=n,this.startSelection=i,this.selectionsAfter=r}setSelAfter(e){return new S(this.changes,this.effects,this.mapped,this.startSelection,e)}toJSON(){var e,t,n;return{changes:null===(e=this.changes)||void 0===e?void 0:e.toJSON(),mapped:null===(t=this.mapped)||void 0===t?void 0:t.toJSON(),startSelection:null===(n=this.startSelection)||void 0===n?void 0:n.toJSON(),selectionsAfter:this.selectionsAfter.map(e=>e.toJSON())}}static fromJSON(e){return new S(e.changes&&s.as.fromJSON(e.changes),[],e.mapped&&s.n0.fromJSON(e.mapped),e.startSelection&&s.jT.fromJSON(e.startSelection),e.selectionsAfter.map(s.jT.fromJSON))}static fromTransaction(e,t){let n=E;for(let t of e.startState.facet(b)){let i=t(e);i.length&&(n=n.concat(i))}return!n.length&&e.changes.empty?null:new S(e.changes.invert(e.startState.doc),n,void 0,t||e.startState.selection,E)}static selection(e){return new S(void 0,E,void 0,void 0,e)}}function C(e,t,n,i){let r=e.slice(t+1>n+20?t-n-1:0,t);return r.push(i),r}function T(e,t){return e.length?t.length?e.concat(t):e:t}let E=[];function A(e,t){if(!e.length)return[S.selection([t])];{let n=e[e.length-1],i=n.selectionsAfter.slice(Math.max(0,n.selectionsAfter.length-200));return i.length&&i[i.length-1].eq(t)?e:(i.push(t),C(e,e.length-1,1e9,n.setSelAfter(i)))}}function O(e,t){if(!e.length)return e;let n=e.length,i=E;for(;n;){let r=function(e,t,n){let i=T(e.selectionsAfter.length?e.selectionsAfter.map(e=>e.map(t)):E,n);if(!e.changes)return S.selection(i);let r=e.changes.map(t),o=t.mapDesc(e.changes,!0),a=e.mapped?e.mapped.composeDesc(o):o;return new S(r,s.Py.mapEffects(e.effects,t),a,e.startSelection.map(o),i)}(e[n-1],t,i);if(r.changes&&!r.changes.empty||r.effects.length){let t=e.slice(0,n);return t[n-1]=r,t}t=r.mapped,n--,i=r.selectionsAfter}return i.length?[S.selection(i)]:E}let j=/^(input\.type|delete)($|\.)/;class P{constructor(e,t,n=0,i){this.done=e,this.undone=t,this.prevTime=n,this.prevUserEvent=i}isolate(){return this.prevTime?new P(this.done,this.undone):this}addChanges(e,t,n,i,r){var o,a;let l,c,h=this.done,u=h[h.length-1];return new P(h=u&&u.changes&&!u.changes.empty&&e.changes&&(!n||j.test(n))&&(!u.selectionsAfter.length&&t-this.prevTime<i.newGroupDelay&&i.joinToEvent(r,(o=u.changes,a=e.changes,l=[],c=!1,o.iterChangedRanges((e,t)=>l.push(e,t)),a.iterChangedRanges((e,t,n,i)=>{for(let e=0;e<l.length;){let t=l[e++],r=l[e++];i>=t&&n<=r&&(c=!0)}}),c))||"input.type.compose"==n)?C(h,h.length-1,i.minDepth,new S(e.changes.compose(u.changes),T(s.Py.mapEffects(e.effects,u.changes),u.effects),u.mapped,u.startSelection,E)):C(h,h.length,i.minDepth,e),E,t,n)}addSelection(e,t,n,i){var r;let o=this.done.length?this.done[this.done.length-1].selectionsAfter:E;return o.length>0&&t-this.prevTime<i&&n==this.prevUserEvent&&n&&/^select($|\.)/.test(n)&&(r=o[o.length-1]).ranges.length==e.ranges.length&&0===r.ranges.filter((t,n)=>t.empty!=e.ranges[n].empty).length?this:new P(A(this.done,e),this.undone,t,n)}addMapping(e){return new P(O(this.done,e),O(this.undone,e),this.prevTime,this.prevUserEvent)}pop(e,t,n){let i=0==e?this.done:this.undone;if(0==i.length)return null;let r=i[i.length-1],o=r.selectionsAfter[0]||(r.startSelection?r.startSelection.map(r.changes.invertedDesc,1):t.selection);if(n&&r.selectionsAfter.length){let n,s;return t.update({selection:r.selectionsAfter[r.selectionsAfter.length-1],annotations:g.of({side:e,rest:(n=i[i.length-1],(s=i.slice())[i.length-1]=n.setSelAfter(n.selectionsAfter.slice(0,n.selectionsAfter.length-1)),s),selection:o}),userEvent:0==e?"select.undo":"select.redo",scrollIntoView:!0})}if(!r.changes)return null;{let n=1==i.length?E:i.slice(0,i.length-1);return r.mapped&&(n=O(n,r.mapped)),t.update({changes:r.changes,selection:r.startSelection,effects:r.effects,annotations:g.of({side:e,rest:n,selection:o}),filter:!1,userEvent:0==e?"undo":"redo",scrollIntoView:!0})}}}P.empty=new P(E,E);let I=[{key:"Mod-z",run:k,preventDefault:!0},{key:"Mod-y",mac:"Mod-Shift-z",run:_,preventDefault:!0},{linux:"Ctrl-Shift-z",run:_,preventDefault:!0},{key:"Mod-u",run:z,preventDefault:!0},{key:"Alt-u",mac:"Mod-Shift-u",run:M,preventDefault:!0}];function $(e,t){return s.jT.create(e.ranges.map(t),e.mainIndex)}function N(e,t){return e.update({selection:t,scrollIntoView:!0,userEvent:"select"})}function L({state:e,dispatch:t},n){let i=$(e.selection,n);return!i.eq(e.selection,!0)&&(t(N(e,i)),!0)}function D(e,t){return s.jT.cursor(t?e.to:e.from)}function H(e,t){return L(e,n=>n.empty?e.moveByChar(n,t):D(n,t))}function R(e){return e.textDirectionAt(e.state.selection.main.head)==a.Nm.LTR}let B=e=>H(e,!R(e)),V=e=>H(e,R(e));function F(e,t){return L(e,n=>n.empty?e.moveByGroup(n,t):D(n,t))}function U(e,t,n){let i,r,o=(0,l.qz)(e).resolveInner(t.head),a=n?c.md.closedBy:c.md.openedBy;for(let i=t.head;;){let t=n?o.childAfter(i):o.childBefore(i);if(!t)break;!function(e,t,n){if(t.type.prop(n))return!0;let i=t.to-t.from;return i&&(i>2||/[^\s,.;:]/.test(e.sliceDoc(t.from,t.to)))||t.firstChild}(e,t,a)?i=n?t.to:t.from:o=t}return r=o.type.prop(a)&&(i=n?(0,l.Um)(e,o.from,1):(0,l.Um)(e,o.to,-1))&&i.matched?n?i.end.to:i.end.from:n?o.to:o.from,s.jT.cursor(r,n?-1:1)}function W(e,t){return L(e,n=>{if(!n.empty)return D(n,t);let i=e.moveVertically(n,t);return i.head!=n.head?i:e.moveToLineBoundary(n,t)})}"undefined"!=typeof Intl&&Intl.Segmenter;let q=e=>W(e,!1),J=e=>W(e,!0);function Z(e){let t=e.scrollDOM.clientHeight<e.scrollDOM.scrollHeight-2,n=0,i=0,r;if(t){for(let t of e.state.facet(a.tk.scrollMargins)){let r=t(e);(null==r?void 0:r.top)&&(n=Math.max(null==r?void 0:r.top,n)),(null==r?void 0:r.bottom)&&(i=Math.max(null==r?void 0:r.bottom,i))}r=e.scrollDOM.clientHeight-n-i}else r=(e.dom.ownerDocument.defaultView||window).innerHeight;return{marginTop:n,marginBottom:i,selfScroll:t,height:Math.max(e.defaultLineHeight,r-5)}}function Y(e,t){let n,i=Z(e),{state:r}=e,o=$(r.selection,n=>n.empty?e.moveVertically(n,t,i.height):D(n,t));if(o.eq(r.selection))return!1;if(i.selfScroll){let t=e.coordsAtPos(r.selection.main.head),s=e.scrollDOM.getBoundingClientRect(),l=s.top+i.marginTop,c=s.bottom-i.marginBottom;t&&t.top>l&&t.bottom<c&&(n=a.tk.scrollIntoView(o.main.head,{y:"start",yMargin:t.top-l}))}return e.dispatch(N(r,o),{effects:n}),!0}let Q=e=>Y(e,!1),X=e=>Y(e,!0);function G(e,t,n){let i=e.lineBlockAt(t.head),r=e.moveToLineBoundary(t,n);if(r.head==t.head&&r.head!=(n?i.to:i.from)&&(r=e.moveToLineBoundary(t,n,!1)),!n&&r.head==i.from&&i.length){let n=/^\s*/.exec(e.state.sliceDoc(i.from,Math.min(i.from+100,i.to)))[0].length;n&&t.head!=i.from+n&&(r=s.jT.cursor(i.from+n))}return r}function K(e,t,n){let i=$(e.state.selection,e=>{e.undirectional&&e.head>=e.anchor!=t&&(e=s.jT.range(e.head,e.anchor));let i=n(e);return s.jT.range(e.anchor,i.head,i.goalColumn,i.bidiLevel||void 0,i.assoc)});return!i.eq(e.state.selection)&&(e.dispatch(N(e.state,i)),!0)}function ee(e,t){return K(e,t,n=>e.moveByChar(n,t))}let et=e=>ee(e,!R(e)),en=e=>ee(e,R(e));function ei(e,t){return K(e,t,n=>e.moveByGroup(n,t))}function er(e,t){return K(e,t,n=>e.moveVertically(n,t))}let eo=e=>er(e,!1),es=e=>er(e,!0);function ea(e,t){return K(e,t,n=>e.moveVertically(n,t,Z(e).height))}let el=e=>ea(e,!1),ec=e=>ea(e,!0),eh=({state:e,dispatch:t})=>(t(N(e,{anchor:0})),!0),eu=({state:e,dispatch:t})=>(t(N(e,{anchor:e.doc.length})),!0),ed=({state:e,dispatch:t})=>(t(N(e,{anchor:e.selection.main.anchor,head:0})),!0),ef=({state:e,dispatch:t})=>(t(N(e,{anchor:e.selection.main.anchor,head:e.doc.length})),!0);function ep(e,t){let{state:n}=e,i=n.selection,r=n.selection.ranges.slice();for(let i of n.selection.ranges){let o=n.doc.lineAt(i.head);if(t?o.to<e.state.doc.length:o.from>0)for(let n=i;;){let i=e.moveVertically(n,t);if(i.head<o.from||i.head>o.to){r.some(e=>e.head==i.head)||r.push(i);break}if(i.head==n.head)break;n=i}}return r.length!=i.ranges.length&&(e.dispatch(N(n,s.jT.create(r,r.length-1))),!0)}function em(e,t){if(e.state.readOnly)return!1;let n="delete.selection",{state:i}=e,r=i.changeByRange(i=>{let{from:r,to:o}=i;if(r==o){let s=t(i);s<r?(n="delete.backward",s=eg(e,s,!1)):s>r&&(n="delete.forward",s=eg(e,s,!0)),r=Math.min(r,s),o=Math.max(o,s)}else r=eg(e,r,!1),o=eg(e,o,!0);return r==o?{range:i}:{changes:{from:r,to:o},range:s.jT.cursor(r,r<i.head?-1:1)}});return!r.changes.empty&&(e.dispatch(i.update(r,{scrollIntoView:!0,userEvent:n,effects:"delete.selection"==n?a.tk.announce.of(i.phrase("Selection deleted")):void 0})),!0)}function eg(e,t,n){if(e instanceof a.tk)for(let i of e.state.facet(a.tk.atomicRanges).map(t=>t(e)))i.between(t,t,(e,i)=>{e<t&&i>t&&(t=n?i:e)});return t}let ev=(e,t,n)=>em(e,i=>{let r=i.from,{state:o}=e,a=o.doc.lineAt(r),c,h;if(n&&!t&&r>a.from&&r<a.from+200&&!/[^ \t]/.test(c=a.text.slice(0,r-a.from))){if("	"==c[c.length-1])return r-1;let e=(0,s.IS)(c,o.tabSize)%(0,l.y1)(o)||(0,l.y1)(o);for(let t=0;t<e&&" "==c[c.length-1-t];t++)r--;h=r}else(h=(0,s.cp)(a.text,r-a.from,t,t)+a.from)==r&&a.number!=(t?o.doc.lines:1)?h+=t?1:-1:!t&&/[\ufe00-\ufe0f]/.test(a.text.slice(h-a.from,r-a.from))&&(h=(0,s.cp)(a.text,h-a.from,!1,!1)+a.from);return h}),eb=e=>ev(e,!1,!0),ey=e=>ev(e,!0,!1),ex=(e,t)=>em(e,n=>{let i=n.head,{state:r}=e,o=r.doc.lineAt(i),a=r.charCategorizer(i);for(let e=null;;){if(i==(t?o.to:o.from)){i==n.head&&o.number!=(t?r.doc.lines:1)&&(i+=t?1:-1);break}let l=(0,s.cp)(o.text,i-o.from,t)+o.from,c=o.text.slice(Math.min(i,l)-o.from,Math.max(i,l)-o.from),h=a(c);if(null!=e&&h!=e)break;(" "!=c||i!=n.head)&&(e=h),i=l}return i}),ew=e=>ex(e,!1);function ek(e){let t=[],n=-1;for(let i of e.selection.ranges){let r=e.doc.lineAt(i.from),o=e.doc.lineAt(i.to);if(i.empty||i.to!=o.from||(o=e.doc.lineAt(i.to-1)),n>=r.number){let e=t[t.length-1];e.to=o.to,e.ranges.push(i)}else t.push({from:r.from,to:o.to,ranges:[i]});n=o.number+1}return t}function e_(e,t,n){if(e.readOnly)return!1;let i=[],r=[];for(let t of ek(e)){if(n?t.to==e.doc.length:0==t.from)continue;let o=e.doc.lineAt(n?t.to+1:t.from-1),a=o.length+1;if(n)for(let n of(i.push({from:t.to,to:o.to},{from:t.from,insert:o.text+e.lineBreak}),t.ranges))r.push(s.jT.range(Math.min(e.doc.length,n.anchor+a),Math.min(e.doc.length,n.head+a)));else for(let n of(i.push({from:o.from,to:t.from},{from:t.to,insert:e.lineBreak+o.text}),t.ranges))r.push(s.jT.range(n.anchor-a,n.head-a))}return!!i.length&&(t(e.update({changes:i,scrollIntoView:!0,selection:s.jT.create(r,e.selection.mainIndex),userEvent:"move.line"})),!0)}function ez(e,t,n){if(e.readOnly)return!1;let i=[];for(let t of ek(e))n?i.push({from:t.from,insert:e.doc.slice(t.from,t.to)+e.lineBreak}):i.push({from:t.to,insert:e.lineBreak+e.doc.slice(t.from,t.to)});let r=e.changes(i);return t(e.update({changes:r,selection:e.selection.map(r,n?1:-1),scrollIntoView:!0,userEvent:"input.copyline"})),!0}let eM=eC(!1),eS=eC(!0);function eC(e){return({state:t,dispatch:n})=>{if(t.readOnly)return!1;let i=t.changeByRange(n=>{let{from:i,to:r}=n,o=t.doc.lineAt(i),a=!e&&i==r&&function(e,t){if(/\(\)|\[\]|\{\}/.test(e.sliceDoc(t-1,t+1)))return{from:t,to:t};let n=(0,l.qz)(e).resolveInner(t),i=n.childBefore(t),r=n.childAfter(t),o;return i&&r&&i.to<=t&&r.from>=t&&(o=i.type.prop(c.md.closedBy))&&o.indexOf(r.name)>-1&&e.doc.lineAt(i.to).from==e.doc.lineAt(r.from).from&&!/\S/.test(e.sliceDoc(i.to,r.from))?{from:i.to,to:r.from}:null}(t,i);e&&(i=r=(r<=o.to?o:t.doc.lineAt(r)).to);let h=new l.Gn(t,{simulateBreak:i,simulateDoubleBreak:!!a}),u=(0,l.K0)(h,i);for(null==u&&(u=(0,s.IS)(/^\s*/.exec(t.doc.lineAt(i).text)[0],t.tabSize));r<o.to&&/\s/.test(o.text[r-o.from]);)r++;a?{from:i,to:r}=a:i>o.from&&i<o.from+100&&!/\S/.test(o.text.slice(0,i))&&(i=o.from);let d=["",(0,l.SS)(t,u)];return a&&d.push((0,l.SS)(t,h.lineIndent(o.from,-1))),{changes:{from:i,to:r,insert:s.xv.of(d)},range:s.jT.cursor(i+1+d[1].length)}});return n(t.update(i,{scrollIntoView:!0,userEvent:"input"})),!0}}function eT(e,t){let n=-1;return e.changeByRange(i=>{let r=[];for(let o=i.from;o<=i.to;){let s=e.doc.lineAt(o);s.number>n&&(i.empty||i.to>s.from)&&(t(s,r,i),n=s.number),o=s.to+1}let o=e.changes(r);return{changes:r,range:s.jT.range(o.mapPos(i.anchor,1),o.mapPos(i.head,1))}})}let eE=({state:e,dispatch:t})=>!e.readOnly&&(t(e.update(eT(e,(t,n)=>{n.push({from:t.from,insert:e.facet(l.c)})}),{userEvent:"input.indent"})),!0),eA=({state:e,dispatch:t})=>!e.readOnly&&(t(e.update(eT(e,(t,n)=>{let i=/^\s*/.exec(t.text)[0];if(!i)return;let r=(0,s.IS)(i,e.tabSize),o=0,a=(0,l.SS)(e,Math.max(0,r-(0,l.y1)(e)));for(;o<i.length&&o<a.length&&i.charCodeAt(o)==a.charCodeAt(o);)o++;n.push({from:t.from+o,to:t.from+i.length,insert:a.slice(o)})}),{userEvent:"delete.dedent"})),!0),eO=[{key:"Ctrl-b",run:B,shift:et,preventDefault:!0},{key:"Ctrl-f",run:V,shift:en},{key:"Ctrl-p",run:q,shift:eo},{key:"Ctrl-n",run:J,shift:es},{key:"Ctrl-a",run:e=>L(e,t=>s.jT.cursor(e.lineBlockAt(t.head).from,1)),shift:e=>K(e,!1,t=>s.jT.cursor(e.lineBlockAt(t.head).from))},{key:"Ctrl-e",run:e=>L(e,t=>s.jT.cursor(e.lineBlockAt(t.head).to,-1)),shift:e=>K(e,!0,t=>s.jT.cursor(e.lineBlockAt(t.head).to))},{key:"Ctrl-d",run:ey},{key:"Ctrl-h",run:eb},{key:"Ctrl-k",run:e=>em(e,t=>{let n=e.lineBlockAt(t.head).to;return t.head<n?n:Math.min(e.state.doc.length,t.head+1)})},{key:"Ctrl-Alt-h",run:ew},{key:"Ctrl-o",run:({state:e,dispatch:t})=>{if(e.readOnly)return!1;let n=e.changeByRange(e=>({changes:{from:e.from,to:e.to,insert:s.xv.of(["",""])},range:s.jT.cursor(e.from)}));return t(e.update(n,{scrollIntoView:!0,userEvent:"input"})),!0}},{key:"Ctrl-t",run:({state:e,dispatch:t})=>{if(e.readOnly)return!1;let n=e.changeByRange(t=>{if(!t.empty||0==t.from||t.from==e.doc.length)return{range:t};let n=t.from,i=e.doc.lineAt(n),r=n==i.from?n-1:(0,s.cp)(i.text,n-i.from,!1)+i.from,o=n==i.to?n+1:(0,s.cp)(i.text,n-i.from,!0)+i.from;return{changes:{from:r,to:o,insert:e.doc.slice(n,o).append(e.doc.slice(r,n))},range:s.jT.cursor(o)}});return!n.changes.empty&&(t(e.update(n,{scrollIntoView:!0,userEvent:"move.character"})),!0)}},{key:"Ctrl-v",run:X}],ej=[{key:"Alt-ArrowLeft",mac:"Ctrl-ArrowLeft",run:e=>L(e,t=>U(e.state,t,!R(e))),shift:e=>{let t=!R(e);return K(e,t,n=>U(e.state,n,t))}},{key:"Alt-ArrowRight",mac:"Ctrl-ArrowRight",run:e=>L(e,t=>U(e.state,t,R(e))),shift:e=>{let t=R(e);return K(e,t,n=>U(e.state,n,t))}},{key:"Alt-ArrowUp",run:({state:e,dispatch:t})=>e_(e,t,!1)},{key:"Shift-Alt-ArrowUp",run:({state:e,dispatch:t})=>ez(e,t,!1)},{key:"Alt-ArrowDown",run:({state:e,dispatch:t})=>e_(e,t,!0)},{key:"Shift-Alt-ArrowDown",run:({state:e,dispatch:t})=>ez(e,t,!0)},{key:"Mod-Alt-ArrowUp",run:e=>ep(e,!1)},{key:"Mod-Alt-ArrowDown",run:e=>ep(e,!0)},{key:"Escape",run:({state:e,dispatch:t})=>{let n=e.selection,i=null;return n.ranges.length>1?i=s.jT.create([n.main]):n.main.empty||(i=s.jT.create([s.jT.cursor(n.main.head)])),!!i&&(t(N(e,i)),!0)}},{key:"Mod-Enter",run:eS},{key:"Alt-l",mac:"Ctrl-l",run:({state:e,dispatch:t})=>{let n=ek(e).map(({from:t,to:n})=>s.jT.range(t,Math.min(n+1,e.doc.length)));return t(e.update({selection:s.jT.create(n),userEvent:"select"})),!0}},{key:"Mod-i",run:({state:e,dispatch:t})=>{let n=$(e.selection,t=>{let n=(0,l.qz)(e),i=n.resolveStack(t.from,1);if(t.empty){let e=n.resolveStack(t.from,-1);e.node.from>=i.node.from&&e.node.to<=i.node.to&&(i=e)}for(let e=i;e;e=e.next){let{node:n}=e;if((n.from<t.from&&n.to>=t.to||n.to>t.to&&n.from<=t.from)&&e.next)return s.jT.range(n.to,n.from)}return t});return!n.eq(e.selection)&&(t(N(e,n)),!0)},preventDefault:!0},{key:"Mod-[",run:eA},{key:"Mod-]",run:eE},{key:"Mod-Alt-\\",run:({state:e,dispatch:t})=>{if(e.readOnly)return!1;let n=Object.create(null),i=new l.Gn(e,{overrideIndentation:e=>{let t=n[e];return null==t?-1:t}}),r=eT(e,(t,r,o)=>{let s=(0,l.K0)(i,t.from);if(null==s)return;/\S/.test(t.text)||(s=0);let a=/^\s*/.exec(t.text)[0],c=(0,l.SS)(e,s);(a!=c||o.from<t.from+a.length)&&(n[t.from]=s,r.push({from:t.from,to:t.from+a.length,insert:c}))});return r.changes.empty||t(e.update(r,{userEvent:"indent"})),!0}},{key:"Shift-Mod-k",run:e=>{if(e.state.readOnly)return!1;let{state:t}=e,n=t.changes(ek(t).map(({from:e,to:n})=>(e>0?e--:n<t.doc.length&&n++,{from:e,to:n}))),i=$(t.selection,t=>{let n;if(e.lineWrapping){let i=e.lineBlockAt(t.head),r=e.coordsAtPos(t.head,t.assoc||1);r&&(n=i.bottom+e.documentTop-r.bottom+e.defaultLineHeight/2)}return e.moveVertically(t,!0,n)}).map(n);return e.dispatch({changes:n,selection:i,scrollIntoView:!0,userEvent:"delete.line"}),!0}},{key:"Shift-Mod-\\",run:({state:e,dispatch:t})=>{let n,i;return n=!1,i=$(e.selection,t=>{let i=(0,l.Um)(e,t.head,-1)||(0,l.Um)(e,t.head,1)||t.head>0&&(0,l.Um)(e,t.head-1,1)||t.head<e.doc.length&&(0,l.Um)(e,t.head+1,-1);if(!i||!i.end)return t;n=!0;let r=i.start.from==t.head?i.end.to:i.end.from;return s.jT.cursor(r)}),!!n&&(t(N(e,i)),!0)}},{key:"Mod-/",run:e=>{let{state:t}=e,n=t.doc.lineAt(t.selection.main.from),i=p(e.state,n.from);return i.line?u(e):!!i.block&&f(e)}},{key:"Alt-A",run:d},{key:"Ctrl-m",mac:"Shift-Alt-m",run:e=>(e.setTabFocusMode(),!0)}].concat([{key:"ArrowLeft",run:B,shift:et,preventDefault:!0},{key:"Mod-ArrowLeft",mac:"Alt-ArrowLeft",run:e=>F(e,!R(e)),shift:e=>ei(e,!R(e)),preventDefault:!0},{mac:"Cmd-ArrowLeft",run:e=>L(e,t=>G(e,t,!R(e))),shift:e=>{let t=!R(e);return K(e,t,n=>G(e,n,t))},preventDefault:!0},{key:"ArrowRight",run:V,shift:en,preventDefault:!0},{key:"Mod-ArrowRight",mac:"Alt-ArrowRight",run:e=>F(e,R(e)),shift:e=>ei(e,R(e)),preventDefault:!0},{mac:"Cmd-ArrowRight",run:e=>L(e,t=>G(e,t,R(e))),shift:e=>{let t=R(e);return K(e,t,n=>G(e,n,t))},preventDefault:!0},{key:"ArrowUp",run:q,shift:eo,preventDefault:!0},{mac:"Cmd-ArrowUp",run:eh,shift:ed},{mac:"Ctrl-ArrowUp",run:Q,shift:el},{key:"ArrowDown",run:J,shift:es,preventDefault:!0},{mac:"Cmd-ArrowDown",run:eu,shift:ef},{mac:"Ctrl-ArrowDown",run:X,shift:ec},{key:"PageUp",run:Q,shift:el},{key:"PageDown",run:X,shift:ec},{key:"Home",run:e=>L(e,t=>G(e,t,!1)),shift:e=>K(e,!1,t=>G(e,t,!1)),preventDefault:!0},{key:"Mod-Home",run:eh,shift:ed},{key:"End",run:e=>L(e,t=>G(e,t,!0)),shift:e=>K(e,!0,t=>G(e,t,!0)),preventDefault:!0},{key:"Mod-End",run:eu,shift:ef},{key:"Enter",run:eM,shift:eM},{key:"Mod-a",run:({state:e,dispatch:t})=>(t(e.update({selection:{anchor:0,head:e.doc.length},userEvent:"select"})),!0)},{key:"Backspace",run:eb,shift:eb,preventDefault:!0},{key:"Delete",run:ey,preventDefault:!0},{key:"Mod-Backspace",mac:"Alt-Backspace",run:ew,preventDefault:!0},{key:"Mod-Delete",mac:"Alt-Delete",run:e=>ex(e,!0),preventDefault:!0},{mac:"Mod-Backspace",run:e=>em(e,t=>{let n=e.moveToLineBoundary(t,!1).head;return t.head>n?n:Math.max(0,t.head-1)}),preventDefault:!0},{mac:"Mod-Delete",run:e=>em(e,t=>{let n=e.moveToLineBoundary(t,!0).head;return t.head<n?n:Math.min(e.state.doc.length,t.head+1)}),preventDefault:!0}].concat(eO.map(e=>({mac:e.key,run:e.run,shift:e.shift})))),eP={key:"Tab",run:eE,shift:eA};var eI=n(479);let e$="function"==typeof String.prototype.normalize?e=>e.normalize("NFKD"):e=>e;class eN{constructor(e,t,n=0,i=e.length,r,o){this.test=o,this.value={from:0,to:0,precise:!1},this.done=!1,this.matches=[],this.buffer="",this.bufferPos=0,this.iter=e.iterRange(n,i),this.bufferStart=n,this.normalize=r?e=>r(e$(e)):e$,this.query=this.normalize(t)}peek(){if(this.bufferPos==this.buffer.length){if(this.bufferStart+=this.buffer.length,this.iter.next(),this.iter.done)return -1;this.bufferPos=0,this.buffer=this.iter.value}return(0,s.gm)(this.buffer,this.bufferPos)}next(){for(;this.matches.length;)this.matches.pop();return this.nextOverlapping()}nextOverlapping(){for(;;){let e=this.peek();if(e<0)return this.done=!0,this;let t=(0,s.bg)(e),n=this.bufferStart+this.bufferPos;this.bufferPos+=(0,s.nZ)(e);let i=this.normalize(t);if(i.length)for(let e=0,r=n,o=!0;;e++){let n=i.charCodeAt(e),s=this.match(n,r,o,this.bufferPos+this.bufferStart,e==i.length-1);if(s)return this.value=s,this;if(e==i.length-1)break;o&&e<t.length&&t.charCodeAt(e)==n?r++:o=!1}}}match(e,t,n,i,r){let o=null;for(let t=0;t<this.matches.length;){let n=this.matches[t],s=!1;this.query.charCodeAt(n.index)==e&&(n.index==this.query.length-1?o={from:n.from,to:i,precise:r&&n.precise}:(n.index++,s=!0)),s?t++:this.matches.splice(t,1)}return this.query.charCodeAt(0)==e&&(1==this.query.length?o={from:t,to:i,precise:n&&r}:this.matches.push({from:t,index:1,precise:n})),o&&this.test&&!this.test(o.from,o.to,this.buffer,this.bufferStart)&&(o=null),o}}"undefined"!=typeof Symbol&&(eN.prototype[Symbol.iterator]=function(){return this});let eL={from:-1,to:-1,match:/.*/.exec(""),precise:!0},eD="gm"+(null==/x/.unicode?"":"u");class eH{constructor(e,t,n,i=0,r=e.length){if(this.text=e,this.to=r,this.curLine="",this.done=!1,this.value=eL,/\\[sWDnr]|\n|\r|\[\^/.test(t))return new eV(e,t,n,i,r);this.re=new RegExp(t,eD+((null==n?void 0:n.ignoreCase)?"i":"")),this.test=null==n?void 0:n.test,this.iter=e.iter();let o=e.lineAt(i);this.curLineStart=o.from,this.matchPos=eF(e,i),this.getLine(this.curLineStart)}getLine(e){this.iter.next(e),this.iter.lineBreak?this.curLine="":(this.curLine=this.iter.value,this.curLineStart+this.curLine.length>this.to&&(this.curLine=this.curLine.slice(0,this.to-this.curLineStart)),this.iter.next())}nextLine(){this.curLineStart=this.curLineStart+this.curLine.length+1,this.curLineStart>this.to?this.curLine="":this.getLine(0)}next(){for(let e=this.matchPos-this.curLineStart;;){this.re.lastIndex=e;let t=this.matchPos<=this.to&&this.re.exec(this.curLine);if(t){let n=this.curLineStart+t.index,i=n+t[0].length;if(this.matchPos=eF(this.text,i+(n==i?1:0)),n==this.curLineStart+this.curLine.length&&this.nextLine(),(n<i||n>this.value.to)&&(!this.test||this.test(n,i,t)))return this.value={from:n,to:i,precise:!0,match:t},this;e=this.matchPos-this.curLineStart}else{if(!(this.curLineStart+this.curLine.length<this.to))return this.done=!0,this;this.nextLine(),e=0}}}}let eR=new WeakMap;class eB{constructor(e,t){this.from=e,this.text=t}get to(){return this.from+this.text.length}static get(e,t,n){let i=eR.get(e);if(!i||i.from>=n||i.to<=t){let i=new eB(t,e.sliceString(t,n));return eR.set(e,i),i}if(i.from==t&&i.to==n)return i;let{text:r,from:o}=i;return o>t&&(r=e.sliceString(t,o)+r,o=t),i.to<n&&(r+=e.sliceString(i.to,n)),eR.set(e,new eB(o,r)),new eB(t,r.slice(t-o,n-o))}}class eV{constructor(e,t,n,i,r){this.text=e,this.to=r,this.done=!1,this.value=eL,this.matchPos=eF(e,i),this.re=new RegExp(t,eD+((null==n?void 0:n.ignoreCase)?"i":"")),this.test=null==n?void 0:n.test,this.flat=eB.get(e,i,this.chunkEnd(i+5e3))}chunkEnd(e){return e>=this.to?this.to:this.text.lineAt(e).to}next(){for(;;){let e=this.re.lastIndex=this.matchPos-this.flat.from,t=this.re.exec(this.flat.text);if(t&&!t[0]&&t.index==e&&(this.re.lastIndex=e+1,t=this.re.exec(this.flat.text)),t){let e=this.flat.from+t.index,n=e+t[0].length;if((this.flat.to>=this.to||t.index+t[0].length<=this.flat.text.length-10)&&(!this.test||this.test(e,n,t)))return this.value={from:e,to:n,precise:!0,match:t},this.matchPos=eF(this.text,n+(e==n?1:0)),this}if(this.flat.to==this.to)return this.done=!0,this;this.flat=eB.get(this.text,this.flat.from,this.chunkEnd(this.flat.from+2*this.flat.text.length))}}}function eF(e,t){if(t>=e.length)return t;let n=e.lineAt(t),i;for(;t<n.to&&(i=n.text.charCodeAt(t-n.from))>=56320&&i<57344;)t++;return t}"undefined"!=typeof Symbol&&(eH.prototype[Symbol.iterator]=eV.prototype[Symbol.iterator]=function(){return this});let eU={highlightWordAroundCursor:!1,minSelectionLength:1,maxMatches:100,wholeWords:!1},eW=s.r$.define({combine:e=>(0,s.BO)(e,eU,{highlightWordAroundCursor:(e,t)=>e||t,minSelectionLength:Math.min,maxMatches:Math.min})}),eq=a.p.mark({class:"cm-selectionMatch"}),eJ=a.p.mark({class:"cm-selectionMatch cm-selectionMatch-main"});function eZ(e,t,n,i){return(0==n||e(t.sliceDoc(n-1,n))!=s.D0.Word)&&(i==t.doc.length||e(t.sliceDoc(i,i+1))!=s.D0.Word)}let eY=a.lg.fromClass(class{constructor(e){this.decorations=this.getDeco(e)}update(e){(e.selectionSet||e.docChanged||e.viewportChanged)&&(this.decorations=this.getDeco(e.view))}getDeco(e){let t=e.state.facet(eW),{state:n}=e,i=n.selection;if(i.ranges.length>1)return a.p.none;let r=i.main,o,l=null;if(r.empty){if(!t.highlightWordAroundCursor)return a.p.none;let e=n.wordAt(r.head);if(!e)return a.p.none;l=n.charCategorizer(r.head),o=n.sliceDoc(e.from,e.to)}else{let e=r.to-r.from;if(e<t.minSelectionLength||e>200)return a.p.none;if(t.wholeWords){var c,h,u;if(o=n.sliceDoc(r.from,r.to),!(eZ(l=n.charCategorizer(r.head),n,r.from,r.to)&&(c=l,h=r.from,u=r.to,c(n.sliceDoc(h,h+1))==s.D0.Word&&c(n.sliceDoc(u-1,u))==s.D0.Word)))return a.p.none}else if(!(o=n.sliceDoc(r.from,r.to)))return a.p.none}let d=[];for(let i of e.visibleRanges){let e=new eN(n.doc,o,i.from,i.to);for(;!e.next().done;){let{from:i,to:o}=e.value;if((!l||eZ(l,n,i,o))&&(r.empty&&i<=r.from&&o>=r.to?d.push(eJ.range(i,o)):(i>=r.to||o<=r.from)&&d.push(eq.range(i,o)),d.length>t.maxMatches))return a.p.none}}return a.p.set(d)}},{decorations:e=>e.decorations}),eQ=a.tk.baseTheme({".cm-selectionMatch":{backgroundColor:"#99ff7780"},".cm-searchMatch .cm-selectionMatch":{backgroundColor:"transparent"}}),eX=({state:e,dispatch:t})=>{let{selection:n}=e,i=s.jT.create(n.ranges.map(t=>e.wordAt(t.head)||s.jT.cursor(t.head)),n.mainIndex);return!i.eq(n)&&(t(e.update({selection:i})),!0)},eG=s.r$.define({combine:e=>(0,s.BO)(e,{top:!1,caseSensitive:!1,literal:!1,regexp:!1,wholeWord:!1,createPanel:e=>new tv(e),scrollToMatch:e=>a.tk.scrollIntoView(e)})});class eK{constructor(e){this.search=e.search,this.caseSensitive=!!e.caseSensitive,this.literal=!!e.literal,this.regexp=!!e.regexp,this.replace=e.replace||"",this.valid=!!this.search&&(!this.regexp||function(e){try{return new RegExp(e,eD),!0}catch(e){return!1}}(this.search)),this.unquoted=this.unquote(this.search),this.wholeWord=!!e.wholeWord,this.test=e.test}unquote(e){return this.literal?e:e.replace(/\\([nrt\\])/g,(e,t)=>"n"==t?"\n":"r"==t?"\r":"t"==t?"	":"\\")}eq(e){return this.search==e.search&&this.replace==e.replace&&this.caseSensitive==e.caseSensitive&&this.regexp==e.regexp&&this.wholeWord==e.wholeWord&&this.test==e.test}create(){return this.regexp?new e2(this):new e3(this)}getCursor(e,t=0,n){let i=e.doc?e:s.yy.create({doc:e});return null==n&&(n=i.doc.length),this.regexp?e8(this,i,t,n):e1(this,i,t,n)}}class e0{constructor(e){this.spec=e}}function e1(e,t,n,i){var r,o,a,l;let c;return e.wholeWord&&(r=t.doc,o=t.charCategorizer(t.selection.main.head),c=(e,t,n,i)=>((i>e||i+n.length<t)&&(i=Math.max(0,e-2),n=r.sliceString(i,Math.min(r.length,t+2))),(o(e4(n,e-i))!=s.D0.Word||o(e5(n,e-i))!=s.D0.Word)&&(o(e5(n,t-i))!=s.D0.Word||o(e4(n,t-i))!=s.D0.Word))),e.test&&(a=e.test,l=c,c=(e,n,i,r)=>(!l||!!l(e,n,i,r))&&a(e>=r&&n<=r+i.length?i.slice(e-r,n-r):t.doc.sliceString(e,n),t,e,n)),new eN(t.doc,e.unquoted,n,i,e.caseSensitive?void 0:e=>e.toLowerCase(),c)}class e3 extends e0{constructor(e){super(e)}nextMatch(e,t,n){let i=e1(this.spec,e,n,e.doc.length).nextOverlapping();if(i.done){let n=Math.min(e.doc.length,t+this.spec.unquoted.length);i=e1(this.spec,e,0,n).nextOverlapping()}return i.done||i.value.from==t&&i.value.to==n?null:i.value}prevMatchInRange(e,t,n){for(let i=n;;){let n=Math.max(t,i-1e4-this.spec.unquoted.length),r=e1(this.spec,e,n,i),o=null;for(;!r.nextOverlapping().done;)o=r.value;if(o)return o;if(n==t)return null;i-=1e4}}prevMatch(e,t,n){let i=this.prevMatchInRange(e,0,t);return i||(i=this.prevMatchInRange(e,Math.max(0,n-this.spec.unquoted.length),e.doc.length)),i&&(i.from!=t||i.to!=n)?i:null}getReplacement(e){return this.spec.unquote(this.spec.replace)}matchAll(e,t){let n=e1(this.spec,e,0,e.doc.length),i=[];for(;!n.next().done;){if(i.length>=t)return null;i.push(n.value)}return i}highlight(e,t,n,i){let r=e1(this.spec,e,Math.max(0,t-this.spec.unquoted.length),Math.min(n+this.spec.unquoted.length,e.doc.length));for(;!r.next().done;)i(r.value.from,r.value.to)}}function e8(e,t,n,i){var r,o,a;let l;return e.wholeWord&&(r=t.charCategorizer(t.selection.main.head),l=(e,t,n)=>!n[0].length||(r(e4(n.input,n.index))!=s.D0.Word||r(e5(n.input,n.index))!=s.D0.Word)&&(r(e5(n.input,n.index+n[0].length))!=s.D0.Word||r(e4(n.input,n.index+n[0].length))!=s.D0.Word)),e.test&&(o=e.test,a=l,l=(e,n,i)=>(!a||a(e,n,i))&&o(i[0],t,e,n)),new eH(t.doc,e.search,{ignoreCase:!e.caseSensitive,test:l},n,i)}function e4(e,t){return e.slice((0,s.cp)(e,t,!1),t)}function e5(e,t){return e.slice(t,(0,s.cp)(e,t))}class e2 extends e0{nextMatch(e,t,n){let i=e8(this.spec,e,n,e.doc.length).next();return i.done&&(i=e8(this.spec,e,0,t).next()),i.done?null:i.value}prevMatchInRange(e,t,n){for(let i=1;;i++){let r=Math.max(t,n-1e4*i),o=e8(this.spec,e,r,n),s=null;for(;!o.next().done;)s=o.value;if(s&&(r==t||s.from>r+10))return s;if(r==t)return null}}prevMatch(e,t,n){return this.prevMatchInRange(e,0,t)||this.prevMatchInRange(e,n,e.doc.length)}getReplacement(e){return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g,(t,n)=>{if("&"==n)return e.match[0];if("$"==n)return"$";for(let t=n.length;t>0;t--){let i=+n.slice(0,t);if(i>0&&i<e.match.length)return e.match[i]+n.slice(t)}return t})}matchAll(e,t){let n=e8(this.spec,e,0,e.doc.length),i=[];for(;!n.next().done;){if(i.length>=t)return null;i.push(n.value)}return i}highlight(e,t,n,i){let r=e8(this.spec,e,Math.max(0,t-250),Math.min(n+250,e.doc.length));for(;!r.next().done;)i(r.value.from,r.value.to)}}let e7=s.Py.define(),e6=s.Py.define(),e9=s.QQ.define({create:e=>new te(tu(e).create(),null),update(e,t){for(let n of t.effects)n.is(e7)?e=new te(n.value.create(),e.panel):n.is(e6)&&(e=new te(e.query,n.value?th:null));return e},provide:e=>a.mH.from(e,e=>e.panel)});class te{constructor(e,t){this.query=e,this.panel=t}}let tt=a.p.mark({class:"cm-searchMatch"}),tn=a.p.mark({class:"cm-searchMatch cm-searchMatch-selected"}),ti=a.lg.fromClass(class{constructor(e){this.view=e,this.decorations=this.highlight(e.state.field(e9))}update(e){let t=e.state.field(e9);(t!=e.startState.field(e9)||e.docChanged||e.selectionSet||e.viewportChanged)&&(this.decorations=this.highlight(t))}highlight({query:e,panel:t}){if(!t||!e.spec.valid)return a.p.none;let{view:n}=this,i=new s.f_;for(let t=0,r=n.visibleRanges,o=r.length;t<o;t++){let{from:s,to:a}=r[t];for(;t<o-1&&a>r[t+1].from-500;)a=r[++t].to;e.highlight(n.state,s,a,(e,t)=>{let r=n.state.selection.ranges.some(n=>n.from==e&&n.to==t);i.add(e,t,r?tn:tt)})}return i.finish()}},{decorations:e=>e.decorations});function tr(e){return t=>{let n=t.state.field(e9,!1);return n&&n.query.spec.valid?e(t,n):tp(t)}}let to=tr((e,{query:t})=>{let{to:n}=e.state.selection.main,i=t.nextMatch(e.state,n,n);if(!i)return!1;let r=s.jT.single(i.from,i.to),o=e.state.facet(eG);return e.dispatch({selection:r,effects:[tx(e,i),o.scrollToMatch(r.main,e)],userEvent:"select.search"}),tf(e),!0}),ts=tr((e,{query:t})=>{let{state:n}=e,{from:i}=n.selection.main,r=t.prevMatch(n,i,i);if(!r)return!1;let o=s.jT.single(r.from,r.to),a=e.state.facet(eG);return e.dispatch({selection:o,effects:[tx(e,r),a.scrollToMatch(o.main,e)],userEvent:"select.search"}),tf(e),!0}),ta=tr((e,{query:t})=>{let n=t.matchAll(e.state,1e3);return!!n&&!!n.length&&(e.dispatch({selection:s.jT.create(n.map(e=>s.jT.range(e.from,e.to))),userEvent:"select.search.matches"}),!0)}),tl=tr((e,{query:t})=>{let{state:n}=e,{from:i,to:r}=n.selection.main;if(n.readOnly)return!1;let o=t.nextMatch(n,i,i);if(!o)return!1;let l=o,c=[],h,u,d=[];l.precise?l.from==i&&l.to==r&&(u=n.toText(t.getReplacement(l)),c.push({from:l.from,to:l.to,insert:u}),l=t.nextMatch(n,l.from,l.to),d.push(a.tk.announce.of(n.phrase("replaced match on line $",n.doc.lineAt(i).number)+"."))):l=t.nextMatch(n,l.from,l.to);let f=e.state.changes(c);return l&&(h=s.jT.single(l.from,l.to).map(f),d.push(tx(e,l)),d.push(n.facet(eG).scrollToMatch(h.main,e))),e.dispatch({changes:f,selection:h,effects:d,userEvent:"input.replace"}),!0}),tc=tr((e,{query:t})=>{if(e.state.readOnly)return!1;let n=[];for(let i of t.matchAll(e.state,1e9)){let{from:e,to:r,precise:o}=i;o&&n.push({from:e,to:r,insert:t.getReplacement(i)})}if(!n.length)return!1;let i=e.state.phrase("replaced $ matches",n.length)+".";return e.dispatch({changes:n,effects:a.tk.announce.of(i),userEvent:"input.replace.all"}),!0});function th(e){return e.state.facet(eG).createPanel(e)}function tu(e,t){var n,i,r,o,s;let a=e.selection.main,l=a.empty||a.to>a.from+100?"":e.sliceDoc(a.from,a.to);if(t&&!l)return t;let c=e.facet(eG);return new eK({search:(null!==(n=null==t?void 0:t.literal)&&void 0!==n?n:c.literal)?l:l.replace(/\n/g,"\\n"),caseSensitive:null!==(i=null==t?void 0:t.caseSensitive)&&void 0!==i?i:c.caseSensitive,literal:null!==(r=null==t?void 0:t.literal)&&void 0!==r?r:c.literal,regexp:null!==(o=null==t?void 0:t.regexp)&&void 0!==o?o:c.regexp,wholeWord:null!==(s=null==t?void 0:t.wholeWord)&&void 0!==s?s:c.wholeWord})}function td(e){let t=(0,a.Sd)(e,th);return t&&t.dom.querySelector("[main-field]")}function tf(e){let t=td(e);t&&t==e.root.activeElement&&t.select()}let tp=e=>{let t=e.state.field(e9,!1);if(t&&t.panel){let n=td(e);if(n&&n!=e.root.activeElement){let i=tu(e.state,t.query.spec);i.valid&&e.dispatch({effects:e7.of(i)}),n.focus(),n.select()}}else e.dispatch({effects:[e6.of(!0),t?e7.of(tu(e.state,t.query.spec)):s.Py.appendConfig.of(tk)]});return!0},tm=e=>{let t=e.state.field(e9,!1);if(!t||!t.panel)return!1;let n=(0,a.Sd)(e,th);return n&&n.dom.contains(e.root.activeElement)&&e.focus(),e.dispatch({effects:e6.of(!1)}),!0},tg=[{key:"Mod-f",run:tp,scope:"editor search-panel"},{key:"F3",run:to,shift:ts,scope:"editor search-panel",preventDefault:!0},{key:"Mod-g",run:to,shift:ts,scope:"editor search-panel",preventDefault:!0},{key:"Escape",run:tm,scope:"editor search-panel"},{key:"Mod-Shift-l",run:({state:e,dispatch:t})=>{let n=e.selection;if(n.ranges.length>1||n.main.empty)return!1;let{from:i,to:r}=n.main,o=[],a=0;for(let t=new eN(e.doc,e.sliceDoc(i,r));!t.next().done;){if(o.length>1e3)return!1;t.value.from==i&&(a=o.length),o.push(s.jT.range(t.value.from,t.value.to))}return t(e.update({selection:s.jT.create(o,a),userEvent:"select.search.matches"})),!0}},{key:"Mod-Alt-g",run:e=>{let{state:t}=e,n=String(t.doc.lineAt(e.state.selection.main.head).number),{close:i,result:r}=(0,a.vC)(e,{label:t.phrase("Go to line"),input:{type:"text",name:"line",value:n},focus:!0,submitLabel:t.phrase("go")});return r.then(n=>{let r=n&&/^([+-])?(\d+)?(:\d+)?(%)?$/.exec(n.elements.line.value);if(!r){e.dispatch({effects:i});return}let o=t.doc.lineAt(t.selection.main.head),[,l,c,h,u]=r,d=h?+h.slice(1):0,f=c?+c:o.number;if(c&&u){let e=f/100;l&&(e=e*("-"==l?-1:1)+o.number/t.doc.lines),f=Math.round(t.doc.lines*e)}else c&&l&&(f=f*("-"==l?-1:1)+o.number);let p=t.doc.line(Math.max(1,Math.min(t.doc.lines,f))),m=s.jT.cursor(p.from+Math.max(0,Math.min(d,p.length)));e.dispatch({effects:[i,a.tk.scrollIntoView(m.from,{y:"center"})],selection:m})}),!0}},{key:"Mod-d",run:({state:e,dispatch:t})=>{let{ranges:n}=e.selection;if(n.some(e=>e.from===e.to))return eX({state:e,dispatch:t});let i=e.sliceDoc(n[0].from,n[0].to);if(e.selection.ranges.some(t=>e.sliceDoc(t.from,t.to)!=i))return!1;let r=function(e,t){let{main:n,ranges:i}=e.selection,r=e.wordAt(n.head),o=r&&r.from==n.from&&r.to==n.to;for(let n=!1,r=new eN(e.doc,t,i[i.length-1].to);;)if(r.next(),r.done){if(n)return null;r=new eN(e.doc,t,0,Math.max(0,i[i.length-1].from-1)),n=!0}else{if(n&&i.some(e=>e.from==r.value.from))continue;if(o){let t=e.wordAt(r.value.from);if(!t||t.from!=r.value.from||t.to!=r.value.to)continue}return r.value}}(e,i);return!!r&&(t(e.update({selection:e.selection.addRange(s.jT.range(r.from,r.to),!1),effects:a.tk.scrollIntoView(r.to)})),!0)},preventDefault:!0}];class tv{constructor(e){this.view=e;let t=this.query=e.state.field(e9).query.spec;function n(e,t,n){return(0,eI.Z)("button",{class:"cm-button",name:e,onclick:t,type:"button"},n)}this.commit=this.commit.bind(this),this.searchField=(0,eI.Z)("input",{value:t.search,placeholder:tb(e,"Find"),"aria-label":tb(e,"Find"),class:"cm-textfield",name:"search",form:"","main-field":"true",onchange:this.commit,onkeyup:this.commit}),this.replaceField=(0,eI.Z)("input",{value:t.replace,placeholder:tb(e,"Replace"),"aria-label":tb(e,"Replace"),class:"cm-textfield",name:"replace",form:"",onchange:this.commit,onkeyup:this.commit}),this.caseField=(0,eI.Z)("input",{type:"checkbox",name:"case",form:"",checked:t.caseSensitive,onchange:this.commit}),this.reField=(0,eI.Z)("input",{type:"checkbox",name:"re",form:"",checked:t.regexp,onchange:this.commit}),this.wordField=(0,eI.Z)("input",{type:"checkbox",name:"word",form:"",checked:t.wholeWord,onchange:this.commit}),this.dom=(0,eI.Z)("div",{onkeydown:e=>this.keydown(e),class:"cm-search"},[this.searchField,n("next",()=>to(e),[tb(e,"next")]),n("prev",()=>ts(e),[tb(e,"previous")]),n("select",()=>ta(e),[tb(e,"all")]),(0,eI.Z)("label",null,[this.caseField,tb(e,"match case")]),(0,eI.Z)("label",null,[this.reField,tb(e,"regexp")]),(0,eI.Z)("label",null,[this.wordField,tb(e,"by word")]),...e.state.readOnly?[]:[(0,eI.Z)("br"),this.replaceField,n("replace",()=>tl(e),[tb(e,"replace")]),n("replaceAll",()=>tc(e),[tb(e,"replace all")])],(0,eI.Z)("button",{name:"close",onclick:()=>tm(e),"aria-label":tb(e,"close"),type:"button"},["\xd7"])])}commit(){let e=new eK({search:this.searchField.value,caseSensitive:this.caseField.checked,regexp:this.reField.checked,wholeWord:this.wordField.checked,replace:this.replaceField.value});e.eq(this.query)||(this.query=e,this.view.dispatch({effects:e7.of(e)}))}keydown(e){(0,a.$1)(this.view,e,"search-panel")?e.preventDefault():13==e.keyCode&&e.target==this.searchField?(e.preventDefault(),(e.shiftKey?ts:to)(this.view)):13==e.keyCode&&e.target==this.replaceField&&(e.preventDefault(),tl(this.view))}update(e){for(let t of e.transactions)for(let e of t.effects)e.is(e7)&&!e.value.eq(this.query)&&this.setQuery(e.value)}setQuery(e){this.query=e,this.searchField.value=e.search,this.replaceField.value=e.replace,this.caseField.checked=e.caseSensitive,this.reField.checked=e.regexp,this.wordField.checked=e.wholeWord}mount(){this.searchField.select()}get pos(){return 80}get top(){return this.view.state.facet(eG).top}}function tb(e,t){return e.state.phrase(t)}let ty=/[\s\.,:;?!]/;function tx(e,{from:t,to:n}){let i=e.state.doc.lineAt(t),r=e.state.doc.lineAt(n).to,o=Math.max(i.from,t-30),s=Math.min(r,n+30),l=e.state.sliceDoc(o,s);if(o!=i.from){for(let e=0;e<30;e++)if(!ty.test(l[e+1])&&ty.test(l[e])){l=l.slice(e);break}}if(s!=r){for(let e=l.length-1;e>l.length-30;e--)if(!ty.test(l[e-1])&&ty.test(l[e])){l=l.slice(0,e);break}}return a.tk.announce.of(`${e.state.phrase("current match")}. ${l} ${e.state.phrase("on line")} ${i.number}.`)}let tw=a.tk.baseTheme({".cm-panel.cm-search":{padding:"2px 6px 4px",position:"relative","& [name=close]":{position:"absolute",top:"0",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",padding:0,margin:0},"& input, & button, & label":{margin:".2em .6em .2em 0"},"& input[type=checkbox]":{marginRight:".2em"},"& label":{fontSize:"80%",whiteSpace:"pre"}},"&light .cm-searchMatch":{backgroundColor:"#ffff0054"},"&dark .cm-searchMatch":{backgroundColor:"#00ffff8a"},"&light .cm-searchMatch-selected":{backgroundColor:"#ff6a0054"},"&dark .cm-searchMatch-selected":{backgroundColor:"#ff00ff8a"}}),tk=[e9,s.Wl.low(ti),tw];class t_{constructor(e,t,n,i){this.state=e,this.pos=t,this.explicit=n,this.view=i,this.abortListeners=[],this.abortOnDocChange=!1}tokenBefore(e){let t=(0,l.qz)(this.state).resolveInner(this.pos,-1);for(;t&&0>e.indexOf(t.name);)t=t.parent;return t?{from:t.from,to:this.pos,text:this.state.sliceDoc(t.from,this.pos),type:t.type}:null}matchBefore(e){let t=this.state.doc.lineAt(this.pos),n=Math.max(t.from,this.pos-250),i=t.text.slice(n-t.from,this.pos-t.from),r=i.search(tC(e,!1));return r<0?null:{from:n+r,to:this.pos,text:i.slice(r)}}get aborted(){return null==this.abortListeners}addEventListener(e,t,n){"abort"==e&&this.abortListeners&&(this.abortListeners.push(t),n&&n.onDocChange&&(this.abortOnDocChange=!0))}}function tz(e){let t=Object.keys(e).join(""),n=/\w/.test(t);return n&&(t=t.replace(/\w/g,"")),`[${n?"\\w":""}${t.replace(/[^\w\s]/g,"\\$&")}]`}class tM{constructor(e,t,n,i){this.completion=e,this.source=t,this.match=n,this.score=i}}function tS(e){return e.selection.main.from}function tC(e,t){var n;let{source:i}=e,r=t&&"^"!=i[0],o="$"!=i[i.length-1];return r||o?RegExp(`${r?"^":""}(?:${i})${o?"$":""}`,null!==(n=e.flags)&&void 0!==n?n:e.ignoreCase?"i":""):e}let tT=s.q6.define(),tE=new WeakMap;function tA(e){if(!Array.isArray(e))return e;let t=tE.get(e);return t||tE.set(e,t=function(e){let t=e.map(e=>"string"==typeof e?{label:e}:e),[n,i]=t.every(e=>/^\w+$/.test(e.label))?[/\w*$/,/\w+$/]:function(e){let t=Object.create(null),n=Object.create(null);for(let{label:i}of e){t[i[0]]=!0;for(let e=1;e<i.length;e++)n[i[e]]=!0}let i=tz(t)+tz(n)+"*$";return[RegExp("^"+i),new RegExp(i)]}(t);return e=>{let r=e.matchBefore(i);return r||e.explicit?{from:r?r.from:e.pos,options:t,validFor:n}:null}}(e)),t}let tO=s.Py.define(),tj=s.Py.define();class tP{constructor(e){this.pattern=e,this.chars=[],this.folded=[],this.any=[],this.precise=[],this.byWord=[],this.score=0,this.matched=[];for(let t=0;t<e.length;){let n=(0,s.gm)(e,t),i=(0,s.nZ)(n);this.chars.push(n);let r=e.slice(t,t+i),o=r.toUpperCase();this.folded.push((0,s.gm)(o==r?r.toLowerCase():o,0)),t+=i}this.astral=e.length!=this.chars.length}ret(e,t){return this.score=e,this.matched=t,this}match(e){if(0==this.pattern.length)return this.ret(-100,[]);if(e.length<this.pattern.length)return null;let{chars:t,folded:n,any:i,precise:r,byWord:o}=this;if(1==t.length){let i=(0,s.gm)(e,0),r=(0,s.nZ)(i),o=r==e.length?0:-100;if(i==t[0]);else{if(i!=n[0])return null;o+=-200}return this.ret(o,[0,r])}let a=e.indexOf(this.pattern);if(0==a)return this.ret(e.length==this.pattern.length?0:-100,[0,this.pattern.length]);let l=t.length,c=0;if(a<0){for(let r=0,o=Math.min(e.length,200);r<o&&c<l;){let o=(0,s.gm)(e,r);(o==t[c]||o==n[c])&&(i[c++]=r),r+=(0,s.nZ)(o)}if(c<l)return null}let h=0,u=0,d=!1,f=0,p=-1,m=-1,g=/[a-z]/.test(e),v=!0;for(let i=0,c=Math.min(e.length,200),b=0;i<c&&u<l;){let c=(0,s.gm)(e,i);a<0&&(h<l&&c==t[h]&&(r[h++]=i),f<l&&(c==t[f]||c==n[f]?(0==f&&(p=i),m=i+1,f++):f=0));let y,x=c<255?c>=48&&c<=57||c>=97&&c<=122?2:c>=65&&c<=90?1:0:(y=(0,s.bg)(c))!=y.toLowerCase()?1:y!=y.toUpperCase()?2:0;(!i||1==x&&g||0==b&&0!=x)&&(t[u]==c||n[u]==c&&(d=!0)?o[u++]=i:o.length&&(v=!1)),b=x,i+=(0,s.nZ)(c)}return u==l&&0==o[0]&&v?this.result(-100+(d?-200:0),o,e):f==l&&0==p?this.ret(-200-e.length+(m==e.length?0:-100),[0,m]):a>-1?this.ret(-700-e.length,[a,a+this.pattern.length]):f==l?this.ret(-900-e.length,[p,m]):u==l?this.result(-100+(d?-200:0)+-700+(v?0:-1100),o,e):2==t.length?null:this.result((i[0]?-700:0)+-200+-1100,i,e)}result(e,t,n){let i=[],r=0;for(let e of t){let t=e+(this.astral?(0,s.nZ)((0,s.gm)(n,e)):1);r&&i[r-1]==e?i[r-1]=t:(i[r++]=e,i[r++]=t)}return this.ret(e-n.length,i)}}class tI{constructor(e){this.pattern=e,this.matched=[],this.score=0,this.folded=e.toLowerCase()}match(e){if(e.length<this.pattern.length)return null;let t=e.slice(0,this.pattern.length),n=t==this.pattern?0:t.toLowerCase()==this.folded?-200:null;return null==n?null:(this.matched=[0,t.length],this.score=n+(e.length==this.pattern.length?0:-100),this)}}let t$=s.r$.define({combine:e=>(0,s.BO)(e,{activateOnTyping:!0,activateOnCompletion:()=>!1,activateOnTypingDelay:100,selectOnOpen:!0,override:null,closeOnBlur:!0,maxRenderedOptions:100,defaultKeymap:!0,tooltipClass:()=>"",optionClass:()=>"",aboveCursor:!1,icons:!0,addToOptions:[],positionInfo:tL,filterStrict:!1,compareCompletions:(e,t)=>(e.sortText||e.label).localeCompare(t.sortText||t.label),interactionDelay:75,updateSyncTime:100},{defaultKeymap:(e,t)=>e&&t,closeOnBlur:(e,t)=>e&&t,icons:(e,t)=>e&&t,tooltipClass:(e,t)=>n=>tN(e(n),t(n)),optionClass:(e,t)=>n=>tN(e(n),t(n)),addToOptions:(e,t)=>e.concat(t),filterStrict:(e,t)=>e||t})});function tN(e,t){return e?t?e+" "+t:e:t}function tL(e,t,n,i,r,o){let s=e.textDirection==a.Nm.RTL,l=s,c=!1,h="top",u,d,f=t.left-r.left,p=r.right-t.right,m=i.right-i.left,g=i.bottom-i.top;if(l&&f<Math.min(m,p)?l=!1:!l&&p<Math.min(m,f)&&(l=!0),m<=(l?f:p))u=Math.max(r.top,Math.min(n.top,r.bottom-g))-t.top,d=Math.min(400,l?f:p);else{c=!0,d=Math.min(400,(s?t.right:r.right-t.left)-30);let e=r.bottom-t.bottom;e>=g||e>t.top?u=n.bottom-t.top:(h="bottom",u=t.bottom-n.top)}let v=(t.bottom-t.top)/o.offsetHeight,b=(t.right-t.left)/o.offsetWidth;return{style:`${h}: ${u/v}px; max-width: ${d/b}px`,class:"cm-completionInfo-"+(c?s?"left-narrow":"right-narrow":l?"left":"right")}}let tD=s.Py.define();function tH(e,t,n){if(e<=n)return{from:0,to:e};if(t<0&&(t=0),t<=e>>1){let e=Math.floor(t/n);return{from:e*n,to:(e+1)*n}}let i=Math.ceil((e-t)/n);return{from:e-i*n,to:e-(i-1)*n}}class tR{constructor(e,t,n){let i;this.view=e,this.stateField=t,this.applyCompletion=n,this.info=null,this.infoDestroy=null,this.placeInfoReq={read:()=>this.measureInfo(),write:e=>this.placeInfo(e),key:this},this.space=null,this.currentClass="";let r=e.state.field(t),{options:o,selected:s}=r.open,a=e.state.facet(t$);this.optionContent=(i=a.addToOptions.slice(),a.icons&&i.push({render(e){let t=document.createElement("div");return t.classList.add("cm-completionIcon"),e.type&&t.classList.add(...e.type.split(/\s+/g).map(e=>"cm-completionIcon-"+e)),t.setAttribute("aria-hidden","true"),t},position:20}),i.push({render(e,t,n,i){let r=document.createElement("span");r.className="cm-completionLabel";let o=e.displayLabel||e.label,s=0;for(let e=0;e<i.length;){let t=i[e++],n=i[e++];t>s&&r.appendChild(document.createTextNode(o.slice(s,t)));let a=r.appendChild(document.createElement("span"));a.appendChild(document.createTextNode(o.slice(t,n))),a.className="cm-completionMatchedText",s=n}return s<o.length&&r.appendChild(document.createTextNode(o.slice(s))),r},position:50},{render(e){if(!e.detail)return null;let t=document.createElement("span");return t.className="cm-completionDetail",t.textContent=e.detail,t},position:80}),i.sort((e,t)=>e.position-t.position).map(e=>e.render)),this.optionClass=a.optionClass,this.tooltipClass=a.tooltipClass,this.range=tH(o.length,s,a.maxRenderedOptions),this.dom=document.createElement("div"),this.dom.className="cm-tooltip-autocomplete",this.updateTooltipClass(e.state),this.dom.addEventListener("mousedown",n=>{let{options:i}=e.state.field(t).open;for(let t=n.target,r;t&&t!=this.dom;t=t.parentNode)if("LI"==t.nodeName&&(r=/-(\d+)$/.exec(t.id))&&+r[1]<i.length){this.applyCompletion(e,i[+r[1]]),n.preventDefault();return}if(n.target==this.list){let t=this.list.classList.contains("cm-completionListIncompleteTop")&&n.clientY<this.list.firstChild.getBoundingClientRect().top?this.range.from-1:this.list.classList.contains("cm-completionListIncompleteBottom")&&n.clientY>this.list.lastChild.getBoundingClientRect().bottom?this.range.to:null;null!=t&&(e.dispatch({effects:tD.of(t)}),n.preventDefault())}}),this.dom.addEventListener("focusout",t=>{let n=e.state.field(this.stateField,!1);n&&n.tooltip&&e.state.facet(t$).closeOnBlur&&t.relatedTarget!=e.contentDOM&&e.dispatch({effects:tj.of(null)})}),this.showOptions(o,r.id)}mount(){this.updateSel()}showOptions(e,t){this.list&&this.list.remove(),this.list=this.dom.appendChild(this.createListBox(e,t,this.range)),this.list.addEventListener("scroll",()=>{this.info&&this.view.requestMeasure(this.placeInfoReq)})}update(e){var t;let n=e.state.field(this.stateField),i=e.startState.field(this.stateField);if(this.updateTooltipClass(e.state),n!=i){let{options:r,selected:o,disabled:s}=n.open;i.open&&i.open.options==r||(this.range=tH(r.length,o,e.state.facet(t$).maxRenderedOptions),this.showOptions(r,n.id)),this.updateSel(),s!=(null===(t=i.open)||void 0===t?void 0:t.disabled)&&this.dom.classList.toggle("cm-tooltip-autocomplete-disabled",!!s)}}updateTooltipClass(e){let t=this.tooltipClass(e);if(t!=this.currentClass){for(let e of this.currentClass.split(" "))e&&this.dom.classList.remove(e);for(let e of t.split(" "))e&&this.dom.classList.add(e);this.currentClass=t}}positioned(e){this.space=e,this.info&&this.view.requestMeasure(this.placeInfoReq)}updateSel(){let e=this.view.state.field(this.stateField),t=e.open;(t.selected>-1&&t.selected<this.range.from||t.selected>=this.range.to)&&(this.range=tH(t.options.length,t.selected,this.view.state.facet(t$).maxRenderedOptions),this.showOptions(t.options,e.id));let n=this.updateSelectedOption(t.selected);if(n){this.destroyInfo();let{completion:i}=t.options[t.selected],{info:r}=i;if(!r)return;let o="string"==typeof r?document.createTextNode(r):r(i);if(!o)return;"then"in o?o.then(t=>{t&&this.view.state.field(this.stateField,!1)==e&&this.addInfoPane(t,i)}).catch(e=>(0,a.OO)(this.view.state,e,"completion info")):(this.addInfoPane(o,i),n.setAttribute("aria-describedby",this.info.id))}}addInfoPane(e,t){this.destroyInfo();let n=this.info=document.createElement("div");if(n.className="cm-tooltip cm-completionInfo",n.id="cm-completionInfo-"+Math.floor(65535*Math.random()).toString(16),null!=e.nodeType)n.appendChild(e),this.infoDestroy=null;else{let{dom:t,destroy:i}=e;n.appendChild(t),this.infoDestroy=i||null}this.dom.appendChild(n),this.view.requestMeasure(this.placeInfoReq)}updateSelectedOption(e){var t,n;let i,r,o,s=null;for(let t=this.list.firstChild,n=this.range.from;t;t=t.nextSibling,n++)"LI"==t.nodeName&&t.id?n==e?t.hasAttribute("aria-selected")||(t.setAttribute("aria-selected","true"),s=t):t.hasAttribute("aria-selected")&&(t.removeAttribute("aria-selected"),t.removeAttribute("aria-describedby")):n--;return s&&(t=this.list,n=s,i=t.getBoundingClientRect(),r=n.getBoundingClientRect(),o=i.height/t.offsetHeight,r.top<i.top?t.scrollTop-=(i.top-r.top)/o:r.bottom>i.bottom&&(t.scrollTop+=(r.bottom-i.bottom)/o)),s}measureInfo(){let e=this.dom.querySelector("[aria-selected]");if(!e||!this.info)return null;let t=this.dom.getBoundingClientRect(),n=this.info.getBoundingClientRect(),i=e.getBoundingClientRect(),r=this.space;if(!r){let e=this.dom.ownerDocument.documentElement;r={left:0,top:0,right:e.clientWidth,bottom:e.clientHeight}}return i.top>Math.min(r.bottom,t.bottom)-10||i.bottom<Math.max(r.top,t.top)+10?null:this.view.state.facet(t$).positionInfo(this.view,t,i,n,r,this.dom)}placeInfo(e){this.info&&(e?(e.style&&(this.info.style.cssText=e.style),this.info.className="cm-tooltip cm-completionInfo "+(e.class||"")):this.info.style.cssText="top: -1e6px")}createListBox(e,t,n){let i=document.createElement("ul");i.id=t,i.setAttribute("role","listbox"),i.setAttribute("aria-expanded","true"),i.setAttribute("aria-label",this.view.state.phrase("Completions")),i.addEventListener("mousedown",e=>{e.target==i&&e.preventDefault()});let r=null;for(let o=n.from;o<n.to;o++){let{completion:s,match:a}=e[o],{section:l}=s;if(l){let e="string"==typeof l?l:l.name;e!=r&&(o>n.from||0==n.from)&&(r=e,"string"!=typeof l&&l.header?i.appendChild(l.header(l)):i.appendChild(document.createElement("completion-section")).textContent=e)}let c=i.appendChild(document.createElement("li"));c.id=t+"-"+o,c.setAttribute("role","option");let h=this.optionClass(s);for(let e of(h&&(c.className=h),this.optionContent)){let t=e(s,this.view.state,this.view,a);t&&c.appendChild(t)}}return n.from&&i.classList.add("cm-completionListIncompleteTop"),n.to<e.length&&i.classList.add("cm-completionListIncompleteBottom"),i}destroyInfo(){this.info&&(this.infoDestroy&&this.infoDestroy(),this.info.remove(),this.info=null)}destroy(){this.destroyInfo()}}function tB(e){return 100*(e.boost||0)+(e.apply?10:0)+(e.info?5:0)+(e.type?1:0)}class tV{constructor(e,t,n,i,r,o){this.options=e,this.attrs=t,this.tooltip=n,this.timestamp=i,this.selected=r,this.disabled=o}setSelected(e,t){return e==this.selected||e>=this.options.length?this:new tV(this.options,tq(t,e),this.tooltip,this.timestamp,e,this.disabled)}static build(e,t,n,i,r,o){if(i&&!o&&e.some(e=>e.isPending))return i.setDisabled();let s=function(e,t){let n=[],i=null,r=null,o=e=>{n.push(e);let{section:t}=e.completion;if(t){i||(i=[]);let e="string"==typeof t?t:t.name;i.some(t=>t.name==e)||i.push("string"==typeof t?{name:e}:t)}},s=t.facet(t$);for(let i of e)if(i.hasResult()){let e=i.result.getMatch;if(!1===i.result.filter)for(let t of i.result.options)o(new tM(t,i.source,e?e(t):[],1e9-n.length));else{let n=t.sliceDoc(i.from,i.to),a,l=s.filterStrict?new tI(n):new tP(n);for(let t of i.result.options)if(a=l.match(t.label)){let n=t.displayLabel?e?e(t,a.matched):[]:a.matched,s=a.score+(t.boost||0);if(o(new tM(t,i.source,n,s)),"object"==typeof t.section&&"dynamic"===t.section.rank){let{name:e}=t.section;r||(r=Object.create(null)),r[e]=Math.max(s,r[e]||-1e9)}}}}if(i){let e=Object.create(null),t=0;for(let n of i.sort((e,t)=>("dynamic"===e.rank&&"dynamic"===t.rank?r[t.name]-r[e.name]:0)||("number"==typeof e.rank?e.rank:1e9)-("number"==typeof t.rank?t.rank:1e9)||(e.name<t.name?-1:1)))t-=1e5,e[n.name]=t;for(let t of n){let{section:n}=t.completion;n&&(t.score+=e["string"==typeof n?n:n.name])}}let a=[],l=null,c=s.compareCompletions;for(let e of n.sort((e,t)=>t.score-e.score||c(e.completion,t.completion))){let t=e.completion;l&&l.label==t.label&&l.detail==t.detail&&(null==l.type||null==t.type||l.type==t.type)&&l.apply==t.apply&&l.boost==t.boost?tB(e.completion)>tB(l)&&(a[a.length-1]=e):a.push(e),l=e.completion}return a}(e,t);if(!s.length)return i&&e.some(e=>e.isPending)?i.setDisabled():null;let a=t.facet(t$).selectOnOpen?0:-1;if(i&&i.selected!=a&&-1!=i.selected){let e=i.options[i.selected].completion;for(let t=0;t<s.length;t++)if(s[t].completion==e){a=t;break}}return new tV(s,tq(n,a),{pos:e.reduce((e,t)=>t.hasResult()?Math.min(e,t.from):e,1e8),create:t0,above:r.aboveCursor},i?i.timestamp:Date.now(),a,!1)}map(e){return new tV(this.options,this.attrs,{...this.tooltip,pos:e.mapPos(this.tooltip.pos)},this.timestamp,this.selected,this.disabled)}setDisabled(){return new tV(this.options,this.attrs,this.tooltip,this.timestamp,this.selected,!0)}}class tF{constructor(e,t,n){this.active=e,this.id=t,this.open=n}static start(){return new tF(tJ,"cm-ac-"+Math.floor(2e6*Math.random()).toString(36),null)}update(e){let{state:t}=e,n=t.facet(t$),i=(n.override||t.languageDataAt("autocomplete",tS(t)).map(tA)).map(t=>(this.active.find(e=>e.source==t)||new tY(t,this.active.some(e=>0!=e.state)?1:0)).update(e,n));i.length==this.active.length&&i.every((e,t)=>e==this.active[t])&&(i=this.active);let r=this.open,o=e.effects.some(e=>e.is(tX));for(let s of(r&&e.docChanged&&(r=r.map(e.changes)),e.selection||i.some(t=>t.hasResult()&&e.changes.touchesRange(t.from,t.to))||!function(e,t){if(e==t)return!0;for(let n=0,i=0;;){for(;n<e.length&&!e[n].hasResult();)n++;for(;i<t.length&&!t[i].hasResult();)i++;let r=n==e.length,o=i==t.length;if(r||o)return r==o;if(e[n++].result!=t[i++].result)return!1}}(i,this.active)||o?r=tV.build(i,t,this.id,r,n,o):r&&r.disabled&&!i.some(e=>e.isPending)&&(r=null),!r&&i.every(e=>!e.isPending)&&i.some(e=>e.hasResult())&&(i=i.map(e=>e.hasResult()?new tY(e.source,0):e)),e.effects))s.is(tD)&&(r=r&&r.setSelected(s.value,this.id));return i==this.active&&r==this.open?this:new tF(i,this.id,r)}get tooltip(){return this.open?this.open.tooltip:null}get attrs(){return this.open?this.open.attrs:this.active.length?tU:tW}}let tU={"aria-autocomplete":"list"},tW={};function tq(e,t){let n={"aria-autocomplete":"list","aria-haspopup":"listbox","aria-controls":e};return t>-1&&(n["aria-activedescendant"]=e+"-"+t),n}let tJ=[];function tZ(e,t){if(e.isUserEvent("input.complete")){let n=e.annotation(tT);if(n&&t.activateOnCompletion(n))return 12}let n=e.isUserEvent("input.type");return n&&t.activateOnTyping?5:n?1:e.isUserEvent("delete.backward")?2:e.selection?8:e.docChanged?16:0}class tY{constructor(e,t,n=!1){this.source=e,this.state=t,this.explicit=n}hasResult(){return!1}get isPending(){return 1==this.state}update(e,t){let n=tZ(e,t),i=this;for(let t of((8&n||16&n&&this.touches(e))&&(i=new tY(i.source,0)),4&n&&0==i.state&&(i=new tY(this.source,1)),i=i.updateFor(e,n),e.effects))if(t.is(tO))i=new tY(i.source,1,t.value);else if(t.is(tj))i=new tY(i.source,0);else if(t.is(tX))for(let e of t.value)e.source==i.source&&(i=e);return i}updateFor(e,t){return this.map(e.changes)}map(e){return this}touches(e){return e.changes.touchesRange(tS(e.state))}}class tQ extends tY{constructor(e,t,n,i,r,o){super(e,3,t),this.limit=n,this.result=i,this.from=r,this.to=o}hasResult(){return!0}updateFor(e,t){var n;if(!(3&t))return this.map(e.changes);let i=this.result;i.map&&!e.changes.empty&&(i=i.map(i,e.changes));let r=e.changes.mapPos(this.from),o=e.changes.mapPos(this.to,1),s=tS(e.state);if(s>o||!i||2&t&&(tS(e.startState)==this.from||s<this.limit))return new tY(this.source,4&t?1:0);let a=e.changes.mapPos(this.limit);return!function(e,t,n,i){if(!e)return!1;let r=t.sliceDoc(n,i);return"function"==typeof e?e(r,n,i,t):tC(e,!0).test(r)}(i.validFor,e.state,r,o)?i.update&&(i=i.update(i,r,o,new t_(e.state,s,!1)))?new tQ(this.source,this.explicit,a,i,i.from,null!==(n=i.to)&&void 0!==n?n:tS(e.state)):new tY(this.source,1,this.explicit):new tQ(this.source,this.explicit,a,i,r,o)}map(e){if(e.empty)return this;let t=this.result.map?this.result.map(this.result,e):this.result;return t?new tQ(this.source,this.explicit,e.mapPos(this.limit),t,e.mapPos(this.from),e.mapPos(this.to,1)):new tY(this.source,0)}touches(e){return e.changes.touchesRange(this.from,this.to)}}let tX=s.Py.define({map:(e,t)=>e.map(e=>e.map(t))}),tG=s.QQ.define({create:()=>tF.start(),update:(e,t)=>e.update(t),provide:e=>[a.hJ.from(e,e=>e.tooltip),a.tk.contentAttributes.from(e,e=>e.attrs)]});function tK(e,t){let n=t.completion.apply||t.completion.label,i=e.state.field(tG).active.find(e=>e.source==t.source);return i instanceof tQ&&("string"==typeof n?e.dispatch({...function(e,t,n,i){let{main:r}=e.selection,o=n-r.from,a=i-r.from;return{...e.changeByRange(l=>{if(l!=r&&n!=i&&e.sliceDoc(l.from+o,l.from+a)!=e.sliceDoc(n,i))return{range:l};let c=e.toText(t);return{changes:{from:l.from+o,to:i==r.from?l.to:l.from+a,insert:c},range:s.jT.cursor(l.from+o+c.length)}}),scrollIntoView:!0,userEvent:"input.complete"}}(e.state,n,i.from,i.to),annotations:tT.of(t.completion)}):n(e,t.completion,i.from,i.to),!0)}let t0=e=>new tR(e,tG,tK);function t1(e,t="option"){return n=>{let i=n.state.field(tG,!1);if(!i||!i.open||i.open.disabled||Date.now()-i.open.timestamp<n.state.facet(t$).interactionDelay)return!1;let r=1,o;"page"==t&&(o=(0,a.gB)(n,i.open.tooltip))&&(r=Math.max(2,Math.floor(o.dom.offsetHeight/o.dom.querySelector("li").offsetHeight)-1));let{length:s}=i.open.options,l=i.open.selected>-1?i.open.selected+r*(e?1:-1):e?0:s-1;return l<0?l="page"==t?0:s-1:l>=s&&(l="page"==t?s-1:0),n.dispatch({effects:tD.of(l)}),!0}}let t3=e=>!!e.state.field(tG,!1)&&(e.dispatch({effects:tO.of(!0)}),!0);class t8{constructor(e,t){this.active=e,this.context=t,this.time=Date.now(),this.updates=[],this.done=void 0}}let t4=a.lg.fromClass(class{constructor(e){for(let t of(this.view=e,this.debounceUpdate=-1,this.running=[],this.debounceAccept=-1,this.pendingStart=!1,this.composing=0,e.state.field(tG).active))t.isPending&&this.startQuery(t)}update(e){let t=e.state.field(tG),n=e.state.facet(t$);if(!e.selectionSet&&!e.docChanged&&e.startState.field(tG)==t)return;let i=e.transactions.some(e=>{let t=tZ(e,n);return 8&t||(e.selection||e.docChanged)&&!(3&t)});for(let t=0;t<this.running.length;t++){let n=this.running[t];if(i||n.context.abortOnDocChange&&e.docChanged||n.updates.length+e.transactions.length>50&&Date.now()-n.time>1e3){for(let e of n.context.abortListeners)try{e()}catch(e){(0,a.OO)(this.view.state,e)}n.context.abortListeners=null,this.running.splice(t--,1)}else n.updates.push(...e.transactions)}this.debounceUpdate>-1&&clearTimeout(this.debounceUpdate),e.transactions.some(e=>e.effects.some(e=>e.is(tO)))&&(this.pendingStart=!0);let r=this.pendingStart?50:n.activateOnTypingDelay;if(this.debounceUpdate=t.active.some(e=>e.isPending&&!this.running.some(t=>t.active.source==e.source))?setTimeout(()=>this.startUpdate(),r):-1,0!=this.composing)for(let t of e.transactions)t.isUserEvent("input.type")?this.composing=2:2==this.composing&&t.selection&&(this.composing=3)}startUpdate(){this.debounceUpdate=-1,this.pendingStart=!1;let{state:e}=this.view,t=e.field(tG);for(let e of t.active)e.isPending&&!this.running.some(t=>t.active.source==e.source)&&this.startQuery(e);this.running.length&&t.open&&t.open.disabled&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(t$).updateSyncTime))}startQuery(e){let{state:t}=this.view,n=tS(t),i=new t_(t,n,e.explicit,this.view),r=new t8(e,i);this.running.push(r),Promise.resolve(e.source(i)).then(e=>{r.context.aborted||(r.done=e||null,this.scheduleAccept())},e=>{this.view.dispatch({effects:tj.of(null)}),(0,a.OO)(this.view.state,e)})}scheduleAccept(){this.running.every(e=>void 0!==e.done)?this.accept():this.debounceAccept<0&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(t$).updateSyncTime))}accept(){var e;this.debounceAccept>-1&&clearTimeout(this.debounceAccept),this.debounceAccept=-1;let t=[],n=this.view.state.facet(t$),i=this.view.state.field(tG);for(let r=0;r<this.running.length;r++){let o=this.running[r];if(void 0===o.done)continue;if(this.running.splice(r--,1),o.done){let i=tS(o.updates.length?o.updates[0].startState:this.view.state),r=Math.min(i,o.done.from+(o.active.explicit?0:1)),s=new tQ(o.active.source,o.active.explicit,r,o.done,o.done.from,null!==(e=o.done.to)&&void 0!==e?e:i);for(let e of o.updates)s=s.update(e,n);if(s.hasResult()){t.push(s);continue}}let s=i.active.find(e=>e.source==o.active.source);if(s&&s.isPending){if(null==o.done){let e=new tY(o.active.source,0);for(let t of o.updates)e=e.update(t,n);e.isPending||t.push(e)}else this.startQuery(s)}}(t.length||i.open&&i.open.disabled)&&this.view.dispatch({effects:tX.of(t)})}},{eventHandlers:{blur(e){let t=this.view.state.field(tG,!1);if(t&&t.tooltip&&this.view.state.facet(t$).closeOnBlur){let n=t.open&&(0,a.gB)(this.view,t.open.tooltip);n&&n.dom.contains(e.relatedTarget)||setTimeout(()=>this.view.dispatch({effects:tj.of(null)}),10)}},compositionstart(){this.composing=1},compositionend(){3==this.composing&&setTimeout(()=>this.view.dispatch({effects:tO.of(!1)}),20),this.composing=0}}}),t5="object"==typeof navigator&&/Win/.test(navigator.platform),t2=s.Wl.highest(a.tk.domEventHandlers({keydown(e,t){let n=t.state.field(tG,!1);if(!n||!n.open||n.open.disabled||n.open.selected<0||e.key.length>1||e.ctrlKey&&!(t5&&e.altKey)||e.metaKey)return!1;let i=n.open.options[n.open.selected],r=n.active.find(e=>e.source==i.source),o=i.completion.commitCharacters||r.result.commitCharacters;return o&&o.indexOf(e.key)>-1&&tK(t,i),!1}})),t7=a.tk.baseTheme({".cm-tooltip.cm-tooltip-autocomplete":{"& > ul":{fontFamily:"monospace",whiteSpace:"nowrap",overflow:"hidden auto",maxWidth_fallback:"700px",maxWidth:"min(700px, 95vw)",minWidth:"250px",maxHeight:"10em",height:"100%",listStyle:"none",margin:0,padding:0,"& > li, & > completion-section":{padding:"1px 3px",lineHeight:1.2},"& > li":{overflowX:"hidden",textOverflow:"ellipsis",cursor:"pointer"},"& > completion-section":{display:"list-item",borderBottom:"1px solid silver",paddingLeft:"0.5em",opacity:.7}}},"&light .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#17c",color:"white"},"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#777"},"&dark .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#347",color:"white"},"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#444"},".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after":{content:'"\xb7\xb7\xb7"',opacity:.5,display:"block",textAlign:"center",cursor:"pointer"},".cm-tooltip.cm-completionInfo":{position:"absolute",padding:"3px 9px",width:"max-content",maxWidth:"400px",boxSizing:"border-box",whiteSpace:"pre-line"},".cm-completionInfo.cm-completionInfo-left":{right:"100%"},".cm-completionInfo.cm-completionInfo-right":{left:"100%"},".cm-completionInfo.cm-completionInfo-left-narrow":{right:"30px"},".cm-completionInfo.cm-completionInfo-right-narrow":{left:"30px"},"&light .cm-snippetField":{backgroundColor:"#00000022"},"&dark .cm-snippetField":{backgroundColor:"#ffffff22"},".cm-snippetFieldPosition":{verticalAlign:"text-top",width:0,height:"1.15em",display:"inline-block",margin:"0 -0.7px -.7em",borderLeft:"1.4px dotted #888"},".cm-completionMatchedText":{textDecoration:"underline"},".cm-completionDetail":{marginLeft:"0.5em",fontStyle:"italic"},".cm-completionIcon":{fontSize:"90%",width:".8em",display:"inline-block",textAlign:"center",paddingRight:".6em",opacity:"0.6",boxSizing:"content-box"},".cm-completionIcon-function, .cm-completionIcon-method":{"&:after":{content:"'ƒ'"}},".cm-completionIcon-class":{"&:after":{content:"'○'"}},".cm-completionIcon-interface":{"&:after":{content:"'◌'"}},".cm-completionIcon-variable":{"&:after":{content:"'\uD835\uDC65'"}},".cm-completionIcon-constant":{"&:after":{content:"'\uD835\uDC36'"}},".cm-completionIcon-type":{"&:after":{content:"'\uD835\uDC61'"}},".cm-completionIcon-enum":{"&:after":{content:"'∪'"}},".cm-completionIcon-property":{"&:after":{content:"'□'"}},".cm-completionIcon-keyword":{"&:after":{content:"'\uD83D\uDD11︎'"}},".cm-completionIcon-namespace":{"&:after":{content:"'▢'"}},".cm-completionIcon-text":{"&:after":{content:"'abc'",fontSize:"50%",verticalAlign:"middle"}}}),t6=a.p.widget({widget:new class extends a.l9{toDOM(){let e=document.createElement("span");return e.className="cm-snippetFieldPosition",e}ignoreEvent(){return!1}}}),t9=a.p.mark({class:"cm-snippetField"});class ne{constructor(e,t){this.ranges=e,this.active=t,this.deco=a.p.set(e.map(e=>(e.from==e.to?t6:t9).range(e.from,e.to)),!0)}map(e){let t=[];for(let n of this.ranges){let i=n.map(e);if(!i)return null;t.push(i)}return new ne(t,this.active)}selectionInsideField(e){return e.ranges.every(e=>this.ranges.some(t=>t.field==this.active&&t.from<=e.from&&t.to>=e.to))}}let nt=s.Py.define({map:(e,t)=>e&&e.map(t)}),nn=s.Py.define(),ni=s.QQ.define({create:()=>null,update(e,t){for(let n of t.effects){if(n.is(nt))return n.value;if(n.is(nn)&&e)return new ne(e.ranges,n.value)}return e&&t.docChanged&&(e=e.map(t.changes)),e&&t.selection&&!e.selectionInsideField(t.selection)&&(e=null),e},provide:e=>a.tk.decorations.from(e,e=>e?e.deco:a.p.none)});function nr(e){return({state:t,dispatch:n})=>{var i;let r=t.field(ni,!1);if(!r||e<0&&0==r.active)return!1;let o=r.active+e,a=e>0&&!r.ranges.some(t=>t.field==o+e);return n(t.update({selection:(i=r.ranges,s.jT.create(i.filter(e=>e.field==o).map(e=>s.jT.range(e.from,e.to)))),effects:nt.of(a?null:new ne(r.ranges,o)),scrollIntoView:!0})),!0}}({state:e,dispatch:t})=>!!e.field(ni,!1)&&(t(e.update({effects:nt.of(null)})),!0);let no={brackets:["(","[","{","'",'"'],before:")]}:;>",stringPrefixes:[]},ns=s.Py.define({map(e,t){let n=t.mapPos(e,-1,s.gc.TrackAfter);return null==n?void 0:n}}),na=new class extends s.uU{};na.startSide=1,na.endSide=-1;let nl=s.QQ.define({create:()=>s.Xs.empty,update(e,t){if(e=e.map(t.changes),t.selection){let n=t.state.doc.lineAt(t.selection.main.head);e=e.update({filter:e=>e>=n.from&&e<=n.to})}for(let n of t.effects)n.is(ns)&&(e=e.update({add:[na.range(n.value,n.value+1)]}));return e}}),nc="()[]{}<>\xab\xbb\xbb\xab［］｛｝";function nh(e){for(let t=0;t<nc.length;t+=2)if(nc.charCodeAt(t)==e)return nc.charAt(t+1);return(0,s.bg)(e<128?e:e+1)}function nu(e,t){return e.languageDataAt("closeBrackets",t)[0]||no}let nd="object"==typeof navigator&&/Android\b/.test(navigator.userAgent),nf=a.tk.inputHandler.of((e,t,n,i)=>{if((nd?e.composing:e.compositionStarted)||e.state.readOnly)return!1;let r=e.state.selection.main;if(i.length>2||2==i.length&&1==(0,s.nZ)((0,s.gm)(i,0))||t!=r.from||n!=r.to)return!1;let o=function(e,t){let n=nu(e,e.selection.main.head),i=n.brackets||no.brackets;for(let r of i){let o=nh((0,s.gm)(r,0));if(t==r)return o==r?function(e,t,n,i){let r=i.stringPrefixes||no.stringPrefixes,o=null,a=e.changeByRange(i=>{if(!i.empty)return{changes:[{insert:t,from:i.from},{insert:t,from:i.to}],effects:ns.of(i.to+t.length),range:s.jT.range(i.anchor+t.length,i.head+t.length)};let a=i.head,c=ng(e.doc,a),h;if(c==t){if(nv(e,a))return{changes:{insert:t+t,from:a},effects:ns.of(a+t.length),range:s.jT.cursor(a+t.length)};if(nm(e,a)){let i=n&&e.sliceDoc(a,a+3*t.length)==t+t+t?t+t+t:t;return{changes:{from:a,to:a+i.length,insert:i},range:s.jT.cursor(a+i.length)}}}else if(n&&e.sliceDoc(a-2*t.length,a)==t+t&&(h=nb(e,a-2*t.length,r))>-1&&nv(e,h))return{changes:{insert:t+t+t+t,from:a},effects:ns.of(a+t.length),range:s.jT.cursor(a+t.length)};else if(e.charCategorizer(a)(c)!=s.D0.Word&&nb(e,a,r)>-1&&!function(e,t,n,i){let r=(0,l.qz)(e).resolveInner(t,-1),o=i.reduce((e,t)=>Math.max(e,t.length),0);for(let s=0;s<5;s++){let s=e.sliceDoc(r.from,Math.min(r.to,r.from+n.length+o)),a=s.indexOf(n);if(!a||a>-1&&i.indexOf(s.slice(0,a))>-1){let t=r.firstChild;for(;t&&t.from==r.from&&t.to-t.from>n.length+a;){if(e.sliceDoc(t.to-n.length,t.to)==n)return!1;t=t.firstChild}return!0}let l=r.to==t&&r.parent;if(!l)break;r=l}return!1}(e,a,t,r))return{changes:{insert:t+t,from:a},effects:ns.of(a+t.length),range:s.jT.cursor(a+t.length)};return{range:o=i}});return o?null:e.update(a,{scrollIntoView:!0,userEvent:"input.type"})}(e,r,i.indexOf(r+r+r)>-1,n):function(e,t,n,i){let r=null,o=e.changeByRange(o=>{if(!o.empty)return{changes:[{insert:t,from:o.from},{insert:n,from:o.to}],effects:ns.of(o.to+t.length),range:s.jT.range(o.anchor+t.length,o.head+t.length)};let a=ng(e.doc,o.head);return!a||/\s/.test(a)||i.indexOf(a)>-1?{changes:{insert:t+n,from:o.head},effects:ns.of(o.head+t.length),range:s.jT.cursor(o.head+t.length)}:{range:r=o}});return r?null:e.update(o,{scrollIntoView:!0,userEvent:"input.type"})}(e,r,o,n.before||no.before);if(t==o&&nm(e,e.selection.main.from))return function(e,t,n){let i=null,r=e.changeByRange(t=>t.empty&&ng(e.doc,t.head)==n?{changes:{from:t.head,to:t.head+n.length,insert:n},range:s.jT.cursor(t.head+n.length)}:i={range:t});return i?null:e.update(r,{scrollIntoView:!0,userEvent:"input.type"})}(e,0,o)}return null}(e.state,i);return!!o&&(e.dispatch(o),!0)}),np=[{key:"Backspace",run:({state:e,dispatch:t})=>{if(e.readOnly)return!1;let n=nu(e,e.selection.main.head).brackets||no.brackets,i=null,r=e.changeByRange(t=>{if(t.empty){var r,o;let i;let a=(r=e.doc,o=t.head,i=r.sliceString(o-2,o),(0,s.nZ)((0,s.gm)(i,0))==i.length?i:i.slice(1));for(let i of n)if(i==a&&ng(e.doc,t.head)==nh((0,s.gm)(i,0)))return{changes:{from:t.head-i.length,to:t.head+i.length},range:s.jT.cursor(t.head-i.length)}}return{range:i=t}});return i||t(e.update(r,{scrollIntoView:!0,userEvent:"delete.backward"})),!i}}];function nm(e,t){let n=!1;return e.field(nl).between(0,e.doc.length,e=>{e==t&&(n=!0)}),n}function ng(e,t){let n=e.sliceString(t,t+2);return n.slice(0,(0,s.nZ)((0,s.gm)(n,0)))}function nv(e,t){let n=(0,l.qz)(e).resolveInner(t+1);return n.parent&&n.from==t}function nb(e,t,n){let i=e.charCategorizer(t);if(i(e.sliceDoc(t-1,t))!=s.D0.Word)return t;for(let r of n){let n=t-r.length;if(e.sliceDoc(n,t)==r&&i(e.sliceDoc(n-1,n))!=s.D0.Word)return n}return -1}let ny=[{key:"Ctrl-Space",run:t3},{mac:"Alt-`",run:t3},{mac:"Alt-i",run:t3},{key:"Escape",run:e=>{let t=e.state.field(tG,!1);return!!(t&&t.active.some(e=>0!=e.state))&&(e.dispatch({effects:tj.of(null)}),!0)}},{key:"ArrowDown",run:t1(!0)},{key:"ArrowUp",run:t1(!1)},{key:"PageDown",run:t1(!0,"page")},{key:"PageUp",run:t1(!1,"page")},{key:"Enter",run:e=>{let t=e.state.field(tG,!1);return!(e.state.readOnly||!t||!t.open||t.open.selected<0||t.open.disabled||Date.now()-t.open.timestamp<e.state.facet(t$).interactionDelay)&&tK(e,t.open.options[t.open.selected])}}],nx=s.Wl.highest(a.$f.computeN([t$],e=>e.facet(t$).defaultKeymap?[ny]:[]));var nw=n(19890),nk=function(e){void 0===e&&(e={});var t=e.crosshairCursor,n=[];!1!==e.closeBracketsKeymap&&(n=n.concat(np)),!1!==e.defaultKeymap&&(n=n.concat(ej)),!1!==e.searchKeymap&&(n=n.concat(tg)),!1!==e.historyKeymap&&(n=n.concat(I)),!1!==e.foldKeymap&&(n=n.concat(l.e7)),!1!==e.completionKeymap&&(n=n.concat(ny)),!1!==e.lintKeymap&&(n=n.concat(nw.Fv));var i=[];if(!1!==e.lineNumbers&&i.push((0,a.Eu)()),!1!==e.highlightActiveLineGutter&&i.push((0,a.HQ)()),!1!==e.highlightSpecialChars&&i.push((0,a.AE)()),!1!==e.history&&i.push(function(e={}){return[x,y.of(e),a.tk.domEventHandlers({beforeinput(e,t){let n="historyUndo"==e.inputType?k:"historyRedo"==e.inputType?_:null;return!!n&&(e.preventDefault(),n(t))}})]}()),!1!==e.foldGutter&&i.push((0,l.mi)()),!1!==e.drawSelection&&i.push((0,a.Uw)()),!1!==e.dropCursor&&i.push((0,a.qr)()),!1!==e.allowMultipleSelections&&i.push(s.yy.allowMultipleSelections.of(!0)),!1!==e.indentOnInput&&i.push((0,l.nY)()),!1!==e.syntaxHighlighting&&i.push((0,l.nF)(l.R_,{fallback:!0})),!1!==e.bracketMatching&&i.push((0,l.n$)()),!1!==e.closeBrackets&&i.push([nf,nl]),!1!==e.autocompletion&&i.push(function(e={}){return[t2,tG,t$.of(e),t4,nx,t7]}()),!1!==e.rectangularSelection&&i.push((0,a.Zs)()),!1!==(void 0!==t&&t)&&i.push((0,a.S2)()),!1!==e.highlightActiveLine&&i.push((0,a.ZO)()),!1!==e.highlightSelectionMatches)i.push([eQ,eY]);return e.tabSize&&"number"==typeof e.tabSize&&i.push(l.c.of(" ".repeat(e.tabSize))),i.concat([a.$f.of(n.flat())]).filter(Boolean)},n_=n(12981);let nz="#e06c75",nM="#abb2bf",nS="#7d8799",nC="#d19a66",nT="#2c313a",nE="#282c34",nA="#353a42",nO="#528bff",nj=a.tk.theme({"&":{color:nM,backgroundColor:nE},".cm-content":{caretColor:nO},".cm-cursor, .cm-dropCursor":{borderLeftColor:nO},"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":{backgroundColor:"#3E4451"},".cm-panels":{backgroundColor:"#21252b",color:nM},".cm-panels.cm-panels-top":{borderBottom:"2px solid black"},".cm-panels.cm-panels-bottom":{borderTop:"2px solid black"},".cm-searchMatch":{backgroundColor:"#72a1ff59",outline:"1px solid #457dff"},".cm-searchMatch.cm-searchMatch-selected":{backgroundColor:"#6199ff2f"},".cm-activeLine":{backgroundColor:"#6699ff0b"},".cm-selectionMatch":{backgroundColor:"#aafe661a"},"&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket":{backgroundColor:"#bad0f847"},".cm-gutters":{backgroundColor:nE,color:nS,border:"none"},".cm-activeLineGutter":{backgroundColor:nT},".cm-foldPlaceholder":{backgroundColor:"transparent",border:"none",color:"#ddd"},".cm-tooltip":{border:"none",backgroundColor:nA},".cm-tooltip .cm-tooltip-arrow:before":{borderTopColor:"transparent",borderBottomColor:"transparent"},".cm-tooltip .cm-tooltip-arrow:after":{borderTopColor:nA,borderBottomColor:nA},".cm-tooltip-autocomplete":{"& > ul > li[aria-selected]":{backgroundColor:nT,color:nM}}},{dark:!0}),nP=l.Qf.define([{tag:n_.pJ.keyword,color:"#c678dd"},{tag:[n_.pJ.name,n_.pJ.deleted,n_.pJ.character,n_.pJ.propertyName,n_.pJ.macroName],color:nz},{tag:[n_.pJ.function(n_.pJ.variableName),n_.pJ.labelName],color:"#61afef"},{tag:[n_.pJ.color,n_.pJ.constant(n_.pJ.name),n_.pJ.standard(n_.pJ.name)],color:nC},{tag:[n_.pJ.definition(n_.pJ.name),n_.pJ.separator],color:nM},{tag:[n_.pJ.typeName,n_.pJ.className,n_.pJ.number,n_.pJ.changed,n_.pJ.annotation,n_.pJ.modifier,n_.pJ.self,n_.pJ.namespace],color:"#e5c07b"},{tag:[n_.pJ.operator,n_.pJ.operatorKeyword,n_.pJ.url,n_.pJ.escape,n_.pJ.regexp,n_.pJ.link,n_.pJ.special(n_.pJ.string)],color:"#56b6c2"},{tag:[n_.pJ.meta,n_.pJ.comment],color:nS},{tag:n_.pJ.strong,fontWeight:"bold"},{tag:n_.pJ.emphasis,fontStyle:"italic"},{tag:n_.pJ.strikethrough,textDecoration:"line-through"},{tag:n_.pJ.link,color:nS,textDecoration:"underline"},{tag:n_.pJ.heading,fontWeight:"bold",color:nz},{tag:[n_.pJ.atom,n_.pJ.bool,n_.pJ.special(n_.pJ.variableName)],color:nC},{tag:[n_.pJ.processingInstruction,n_.pJ.string,n_.pJ.inserted],color:"#98c379"},{tag:n_.pJ.invalid,color:"#ffffff"}]),nI=[nj,(0,l.nF)(nP)];var n$=a.tk.theme({"&":{backgroundColor:"#fff"}},{dark:!1}),nN=function(e){void 0===e&&(e={});var t=e,n=t.indentWithTab,i=t.editable,r=t.readOnly,o=t.theme,l=void 0===o?"light":o,c=t.placeholder,h=void 0===c?"":c,u=t.basicSetup,d=void 0===u||u,f=[];switch((void 0===n||n)&&f.unshift(a.$f.of([eP])),d&&("boolean"==typeof d?f.unshift(nk()):f.unshift(nk(d))),h&&f.unshift((0,a.W$)(h)),l){case"light":f.push(n$);break;case"dark":f.push(nI);break;case"none":break;default:f.push(l)}return!1===(void 0===i||i)&&f.push(a.tk.editable.of(!1)),void 0!==r&&r&&f.push(s.yy.readOnly.of(!0)),[...f]},nL=e=>({line:e.state.doc.lineAt(e.state.selection.main.from),lineCount:e.state.doc.lines,lineBreak:e.state.lineBreak,length:e.state.doc.length,readOnly:e.state.readOnly,tabSize:e.state.tabSize,selection:e.state.selection,selectionAsSingle:e.state.selection.asSingle().main,ranges:e.state.selection.ranges,selectionCode:e.state.sliceDoc(e.state.selection.main.from,e.state.selection.main.to),selections:e.state.selection.ranges.map(t=>e.state.sliceDoc(t.from,t.to)),selectedText:e.state.selection.ranges.some(e=>!e.empty)});class nD{constructor(e,t){this.timeLeftMS=void 0,this.timeoutMS=void 0,this.isCancelled=!1,this.isTimeExhausted=!1,this.callbacks=[],this.timeLeftMS=t,this.timeoutMS=t,this.callbacks.push(e)}tick(){if(!this.isCancelled&&!this.isTimeExhausted&&(this.timeLeftMS--,this.timeLeftMS<=0)){this.isTimeExhausted=!0;var e=this.callbacks.slice();this.callbacks.length=0,e.forEach(e=>{try{e()}catch(e){console.error("TimeoutLatch callback error:",e)}})}}cancel(){this.isCancelled=!0,this.callbacks.length=0}reset(){this.timeLeftMS=this.timeoutMS,this.isCancelled=!1,this.isTimeExhausted=!1}get isDone(){return this.isCancelled||this.isTimeExhausted}}class nH{constructor(){this.interval=null,this.latches=new Set}add(e){this.latches.add(e),this.start()}remove(e){this.latches.delete(e),0===this.latches.size&&this.stop()}start(){null===this.interval&&(this.interval=setInterval(()=>{this.latches.forEach(e=>{e.tick(),e.isDone&&this.remove(e)})},1))}stop(){null!==this.interval&&(clearInterval(this.interval),this.interval=null)}}var nR=null,nB=()=>"undefined"==typeof window?new nH:(nR||(nR=new nH),nR),nV=a.tk.theme({"& .cm-scroller":{height:"100% !important"}}),nF=null,nU=null,nW=s.q6.define(),nq=[],nJ=n(52676),nZ=["className","value","selection","extensions","onChange","onStatistics","onCreateEditor","onUpdate","autoFocus","theme","height","minHeight","maxHeight","width","minWidth","maxWidth","basicSetup","placeholder","indentWithTab","editable","readOnly","root","initialState"],nY=(0,o.forwardRef)((e,t)=>{var n,l,c,h,u,d,f,p,m,g,v,b,y,x,w,k,_,z,M,S,C,T,E,A,O,j,P,I,$,N,L,D,H,R,B,V,F,U,W,q,J,Z,Y,Q,X,G,K,ee,et,en=e.className,ei=e.value,er=void 0===ei?"":ei,eo=e.selection,es=e.extensions,ea=e.onChange,el=e.onStatistics,ec=e.onCreateEditor,eh=e.onUpdate,eu=e.autoFocus,ed=e.theme,ef=void 0===ed?"light":ed,ep=e.height,em=e.minHeight,eg=e.maxHeight,ev=e.width,eb=e.minWidth,ey=e.maxWidth,ex=e.basicSetup,ew=e.placeholder,ek=e.indentWithTab,e_=e.editable,ez=e.readOnly,eM=e.root,eS=e.initialState,eC=(0,r.Z)(e,nZ),eT=(0,o.useRef)(null),eE=(l=(n={root:eM,value:er,autoFocus:eu,theme:ef,height:ep,minHeight:em,maxHeight:eg,width:ev,minWidth:eb,maxWidth:ey,basicSetup:ex,placeholder:ew,indentWithTab:ek,editable:e_,readOnly:ez,selection:eo,onChange:ea,onStatistics:el,onCreateEditor:ec,onUpdate:eh,extensions:void 0===es?[]:es,initialState:eS}).value,c=n.selection,h=n.onChange,u=n.onStatistics,d=n.onCreateEditor,f=n.onUpdate,m=void 0===(p=n.extensions)?nq:p,g=n.autoFocus,b=void 0===(v=n.theme)?"light":v,x=void 0===(y=n.height)?null:y,k=void 0===(w=n.minHeight)?null:w,z=void 0===(_=n.maxHeight)?null:_,S=void 0===(M=n.width)?null:M,T=void 0===(C=n.minWidth)?null:C,A=void 0===(E=n.maxWidth)?null:E,j=void 0===(O=n.placeholder)?"":O,I=void 0===(P=n.editable)||P,N=void 0!==($=n.readOnly)&&$,D=void 0===(L=n.indentWithTab)||L,R=void 0===(H=n.basicSetup)||H,B=n.root,V=n.initialState,U=(F=(0,o.useState)())[0],W=F[1],J=(q=(0,o.useState)())[0],Z=q[1],Q=(Y=(0,o.useState)())[0],X=Y[1],G=(0,o.useState)(()=>({current:null}))[0],K=(0,o.useState)(()=>({current:null}))[0],ee=function(e,t,n,i,r,o){if(!e&&!t&&!n&&!i&&!r&&!o)return null;var s=JSON.stringify({height:e,minHeight:t,maxHeight:n,width:i,minWidth:r,maxWidth:o});return s===nF?nU:(nF=s,nU=a.tk.theme({"&":{height:e,minHeight:t,maxHeight:n,width:i,minWidth:r,maxWidth:o}}))}(x,k,z,S,T,A),et=[a.tk.updateListener.of(e=>{e.docChanged&&"function"==typeof h&&!e.transactions.some(e=>e.annotation(nW))&&(G.current?G.current.reset():(G.current=new nD(()=>{if(K.current){var e=K.current;K.current=null,e()}G.current=null},200),nB().add(G.current)),h(e.state.doc.toString(),e)),u&&u(nL(e))}),...ee?[ee]:[],nV,...nN({theme:b,editable:I,readOnly:N,placeholder:j,indentWithTab:D,basicSetup:R})],f&&"function"==typeof f&&et.push(a.tk.updateListener.of(f)),et=et.concat(m),(0,o.useLayoutEffect)(()=>{if(U&&!Q){var e={doc:l,selection:c,extensions:et},t=V?s.yy.fromJSON(V.json,e,V.fields):s.yy.create(e);if(X(t),!J){var n=new a.tk({state:t,parent:U,root:B});Z(n),d&&d(n,t)}}return()=>{J&&(X(void 0),Z(void 0))}},[U,Q]),(0,o.useEffect)(()=>{n.container&&W(n.container)},[n.container]),(0,o.useEffect)(()=>()=>{J&&(J.destroy(),Z(void 0)),G.current&&(G.current.cancel(),G.current=null)},[J]),(0,o.useEffect)(()=>{g&&J&&J.focus()},[g,J]),(0,o.useEffect)(()=>{J&&J.dispatch({effects:s.Py.reconfigure.of(et)})},[b,m,x,k,z,S,T,A,j,I,N,D,R,h,f]),(0,o.useEffect)(()=>{if(void 0!==l){var e=J?J.state.doc.toString():"";if(J&&l!==e){var t=G.current&&!G.current.isDone,n=()=>{J&&l!==J.state.doc.toString()&&J.dispatch({changes:{from:0,to:J.state.doc.toString().length,insert:l||""},annotations:[nW.of(!0)]})};t?K.current=n:n()}}},[l,J]),{state:Q,setState:X,view:J,setView:Z,container:U,setContainer:W}),eA=eE.state,eO=eE.view,ej=eE.container,eP=eE.setContainer;(0,o.useImperativeHandle)(t,()=>({editor:eT.current,state:eA,view:eO}),[eT,ej,eA,eO]);var eI=(0,o.useCallback)(e=>{eT.current=e,eP(e)},[eP]);if("string"!=typeof er)throw Error("value must be typeof string but got "+typeof er);var e$="string"==typeof ef?"cm-theme-"+ef:"cm-theme";return(0,nJ.jsx)("div",(0,i.Z)({ref:eI,className:""+e$+(en?" "+en:"")},eC))});nY.displayName="CodeMirror";var nQ=nY},28680:function(e,t,n){"use strict";n.d(t,{Z:function(){return function e(t){if("string"==typeof t||"number"==typeof t)return""+t;let n="";if(Array.isArray(t))for(let i=0,r;i<t.length;i++)""!==(r=e(t[i]))&&(n+=(n&&" ")+r);else for(let e in t)t[e]&&(n+=(n&&" ")+e);return n}}})},37445:function(e,t,n){"use strict";n.d(t,{mY:function(){return j}});var i=/[\\\/_+.#"@\[\(\{&]/,r=/[\\\/_+.#"@\[\(\{&]/g,o=/[\s-]/,s=/[\s-]/g;function a(e){return e.toLowerCase().replace(s," ")}var l=n(1506),c=n(75271),h=n(26861),u=n(622),d=n(26729),f='[cmdk-group=""]',p='[cmdk-group-items=""]',m='[cmdk-item=""]',g=`${m}:not([aria-disabled="true"])`,v="cmdk-item-select",b="data-value",y=(e,t,n)=>{var l;return l=e,function e(t,n,a,l,c,h,u){if(h===n.length)return c===t.length?1:.99;var d=`${c},${h}`;if(void 0!==u[d])return u[d];for(var f,p,m,g,v=l.charAt(h),b=a.indexOf(v,c),y=0;b>=0;)(f=e(t,n,a,l,b+1,h+1,u))>y&&(b===c?f*=1:i.test(t.charAt(b-1))?(f*=.8,(m=t.slice(c,b-1).match(r))&&c>0&&(f*=Math.pow(.999,m.length))):o.test(t.charAt(b-1))?(f*=.9,(g=t.slice(c,b-1).match(s))&&c>0&&(f*=Math.pow(.999,g.length))):(f*=.17,c>0&&(f*=Math.pow(.999,b-c))),t.charAt(b)!==n.charAt(h)&&(f*=.9999)),(f<.1&&a.charAt(b-1)===l.charAt(h+1)||l.charAt(h+1)===l.charAt(h)&&a.charAt(b-1)!==l.charAt(h))&&.1*(p=e(t,n,a,l,b+1,h+2,u))>f&&(f=.1*p),f>y&&(y=f),b=a.indexOf(v,b+1);return u[d]=y,y}(l=n&&n.length>0?`${l+" "+n.join(" ")}`:l,t,a(l),a(t),0,0,{})},x=c.createContext(void 0),w=()=>c.useContext(x),k=c.createContext(void 0),_=()=>c.useContext(k),z=c.createContext(void 0),M=c.forwardRef((e,t)=>{let n=$(()=>{var t,n;return{search:"",value:null!=(n=null!=(t=e.value)?t:e.defaultValue)?n:"",selectedItemId:void 0,filtered:{count:0,items:new Map,groups:new Set}}}),i=$(()=>new Set),r=$(()=>new Map),o=$(()=>new Map),s=$(()=>new Set),a=P(e),{label:l,children:d,value:w,onValueChange:_,filter:z,shouldFilter:M,loop:S,disablePointerSelection:C=!1,vimBindings:T=!0,...E}=e,A=(0,u.M)(),O=(0,u.M)(),j=(0,u.M)(),N=c.useRef(null),L=D();I(()=>{if(void 0!==w){let e=w.trim();n.current.value=e,B.emit()}},[w]),I(()=>{L(6,J)},[]);let B=c.useMemo(()=>({subscribe:e=>(s.current.add(e),()=>s.current.delete(e)),snapshot:()=>n.current,setState:(e,t,i)=>{var r,o,s,l;if(!Object.is(n.current[e],t)){if(n.current[e]=t,"search"===e)q(),U(),L(1,W);else if("value"===e){if(document.activeElement.hasAttribute("cmdk-input")||document.activeElement.hasAttribute("cmdk-root")){let e=document.getElementById(j);e?e.focus():null==(r=document.getElementById(A))||r.focus()}if(L(7,()=>{var e;n.current.selectedItemId=null==(e=Z())?void 0:e.id,B.emit()}),i||L(5,J),(null==(o=a.current)?void 0:o.value)!==void 0){null==(l=(s=a.current).onValueChange)||l.call(s,null!=t?t:"");return}}B.emit()}},emit:()=>{s.current.forEach(e=>e())}}),[]),V=c.useMemo(()=>({value:(e,t,i)=>{var r;t!==(null==(r=o.current.get(e))?void 0:r.value)&&(o.current.set(e,{value:t,keywords:i}),n.current.filtered.items.set(e,F(t,i)),L(2,()=>{U(),B.emit()}))},item:(e,t)=>(i.current.add(e),t&&(r.current.has(t)?r.current.get(t).add(e):r.current.set(t,new Set([e]))),L(3,()=>{q(),U(),n.current.value||W(),B.emit()}),()=>{o.current.delete(e),i.current.delete(e),n.current.filtered.items.delete(e);let t=Z();L(4,()=>{q(),(null==t?void 0:t.getAttribute("id"))===e&&W(),B.emit()})}),group:e=>(r.current.has(e)||r.current.set(e,new Set),()=>{o.current.delete(e),r.current.delete(e)}),filter:()=>a.current.shouldFilter,label:l||e["aria-label"],getDisablePointerSelection:()=>a.current.disablePointerSelection,listId:A,inputId:j,labelId:O,listInnerRef:N}),[]);function F(e,t){var i,r;let o=null!=(r=null==(i=a.current)?void 0:i.filter)?r:y;return e?o(e,n.current.search,t):0}function U(){if(!n.current.search||!1===a.current.shouldFilter)return;let e=n.current.filtered.items,t=[];n.current.filtered.groups.forEach(n=>{let i=r.current.get(n),o=0;i.forEach(t=>{o=Math.max(e.get(t),o)}),t.push([n,o])});let i=N.current;Y().sort((t,n)=>{var i,r;let o=t.getAttribute("id"),s=n.getAttribute("id");return(null!=(i=e.get(s))?i:0)-(null!=(r=e.get(o))?r:0)}).forEach(e=>{let t=e.closest(p);t?t.appendChild(e.parentElement===t?e:e.closest(`${p} > *`)):i.appendChild(e.parentElement===i?e:e.closest(`${p} > *`))}),t.sort((e,t)=>t[1]-e[1]).forEach(e=>{var t;let n=null==(t=N.current)?void 0:t.querySelector(`${f}[${b}="${encodeURIComponent(e[0])}"]`);null==n||n.parentElement.appendChild(n)})}function W(){let e=Y().find(e=>"true"!==e.getAttribute("aria-disabled")),t=null==e?void 0:e.getAttribute(b);B.setState("value",t||void 0)}function q(){var e,t,s,l;if(!n.current.search||!1===a.current.shouldFilter){n.current.filtered.count=i.current.size;return}n.current.filtered.groups=new Set;let c=0;for(let r of i.current){let i=F(null!=(t=null==(e=o.current.get(r))?void 0:e.value)?t:"",null!=(l=null==(s=o.current.get(r))?void 0:s.keywords)?l:[]);n.current.filtered.items.set(r,i),i>0&&c++}for(let[e,t]of r.current)for(let i of t)if(n.current.filtered.items.get(i)>0){n.current.filtered.groups.add(e);break}n.current.filtered.count=c}function J(){var e,t,n;let i=Z();i&&((null==(e=i.parentElement)?void 0:e.firstChild)===i&&(null==(n=null==(t=i.closest(f))?void 0:t.querySelector('[cmdk-group-heading=""]'))||n.scrollIntoView({block:"nearest"})),i.scrollIntoView({block:"nearest"}))}function Z(){var e;return null==(e=N.current)?void 0:e.querySelector(`${m}[aria-selected="true"]`)}function Y(){var e;return Array.from((null==(e=N.current)?void 0:e.querySelectorAll(g))||[])}function Q(e){let t=Y()[e];t&&B.setState("value",t.getAttribute(b))}function X(e){var t;let n=Z(),i=Y(),r=i.findIndex(e=>e===n),o=i[r+e];null!=(t=a.current)&&t.loop&&(o=r+e<0?i[i.length-1]:r+e===i.length?i[0]:i[r+e]),o&&B.setState("value",o.getAttribute(b))}function G(e){let t=Z(),n=null==t?void 0:t.closest(f),i;for(;n&&!i;)i=null==(n=e>0?function(e,t){let n=e.nextElementSibling;for(;n;){if(n.matches(t))return n;n=n.nextElementSibling}}(n,f):function(e,t){let n=e.previousElementSibling;for(;n;){if(n.matches(t))return n;n=n.previousElementSibling}}(n,f))?void 0:n.querySelector(g);i?B.setState("value",i.getAttribute(b)):X(e)}let K=()=>Q(Y().length-1),ee=e=>{e.preventDefault(),e.metaKey?K():e.altKey?G(1):X(1)},et=e=>{e.preventDefault(),e.metaKey?Q(0):e.altKey?G(-1):X(-1)};return c.createElement(h.WV.div,{ref:t,tabIndex:-1,...E,"cmdk-root":"",onKeyDown:e=>{var t;null==(t=E.onKeyDown)||t.call(E,e);let n=e.nativeEvent.isComposing||229===e.keyCode;if(!(e.defaultPrevented||n))switch(e.key){case"n":case"j":T&&e.ctrlKey&&ee(e);break;case"ArrowDown":ee(e);break;case"p":case"k":T&&e.ctrlKey&&et(e);break;case"ArrowUp":et(e);break;case"Home":e.preventDefault(),Q(0);break;case"End":e.preventDefault(),K();break;case"Enter":{e.preventDefault();let t=Z();if(t){let e=new Event(v);t.dispatchEvent(e)}}}}},c.createElement("label",{"cmdk-label":"",htmlFor:V.inputId,id:V.labelId,style:R},l),H(e,e=>c.createElement(k.Provider,{value:B},c.createElement(x.Provider,{value:V},e))))}),S=c.forwardRef((e,t)=>{var n,i;let r=(0,u.M)(),o=c.useRef(null),s=c.useContext(z),a=w(),l=P(e),f=null!=(i=null==(n=l.current)?void 0:n.forceMount)?i:null==s?void 0:s.forceMount;I(()=>{if(!f)return a.item(r,null==s?void 0:s.id)},[f]);let p=L(r,o,[e.value,e.children,o],e.keywords),m=_(),g=N(e=>e.value&&e.value===p.current),b=N(e=>!!f||!1===a.filter()||!e.search||e.filtered.items.get(r)>0);function y(){var e,t;x(),null==(t=(e=l.current).onSelect)||t.call(e,p.current)}function x(){m.setState("value",p.current,!0)}if(c.useEffect(()=>{let t=o.current;if(!(!t||e.disabled))return t.addEventListener(v,y),()=>t.removeEventListener(v,y)},[b,e.onSelect,e.disabled]),!b)return null;let{disabled:k,value:M,onSelect:S,forceMount:C,keywords:T,...E}=e;return c.createElement(h.WV.div,{ref:(0,d.F)(o,t),...E,id:r,"cmdk-item":"",role:"option","aria-disabled":!!k,"aria-selected":!!g,"data-disabled":!!k,"data-selected":!!g,onPointerMove:k||a.getDisablePointerSelection()?void 0:x,onClick:k?void 0:y},e.children)}),C=c.forwardRef((e,t)=>{let{heading:n,children:i,forceMount:r,...o}=e,s=(0,u.M)(),a=c.useRef(null),l=c.useRef(null),f=(0,u.M)(),p=w(),m=N(e=>!!r||!1===p.filter()||!e.search||e.filtered.groups.has(s));I(()=>p.group(s),[]),L(s,a,[e.value,e.heading,l]);let g=c.useMemo(()=>({id:s,forceMount:r}),[r]);return c.createElement(h.WV.div,{ref:(0,d.F)(a,t),...o,"cmdk-group":"",role:"presentation",hidden:!m||void 0},n&&c.createElement("div",{ref:l,"cmdk-group-heading":"","aria-hidden":!0,id:f},n),H(e,e=>c.createElement("div",{"cmdk-group-items":"",role:"group","aria-labelledby":n?f:void 0},c.createElement(z.Provider,{value:g},e))))}),T=c.forwardRef((e,t)=>{let{alwaysRender:n,...i}=e,r=c.useRef(null),o=N(e=>!e.search);return n||o?c.createElement(h.WV.div,{ref:(0,d.F)(r,t),...i,"cmdk-separator":"",role:"separator"}):null}),E=c.forwardRef((e,t)=>{let{onValueChange:n,...i}=e,r=null!=e.value,o=_(),s=N(e=>e.search),a=N(e=>e.selectedItemId),l=w();return c.useEffect(()=>{null!=e.value&&o.setState("search",e.value)},[e.value]),c.createElement(h.WV.input,{ref:t,...i,"cmdk-input":"",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list",role:"combobox","aria-expanded":!0,"aria-controls":l.listId,"aria-labelledby":l.labelId,"aria-activedescendant":a,id:l.inputId,type:"text",value:r?e.value:s,onChange:e=>{r||o.setState("search",e.target.value),null==n||n(e.target.value)}})}),A=c.forwardRef((e,t)=>{let{children:n,label:i="Suggestions",...r}=e,o=c.useRef(null),s=c.useRef(null),a=N(e=>e.selectedItemId),l=w();return c.useEffect(()=>{if(s.current&&o.current){let e=s.current,t=o.current,n,i=new ResizeObserver(()=>{n=requestAnimationFrame(()=>{let n=e.offsetHeight;t.style.setProperty("--cmdk-list-height",n.toFixed(1)+"px")})});return i.observe(e),()=>{cancelAnimationFrame(n),i.unobserve(e)}}},[]),c.createElement(h.WV.div,{ref:(0,d.F)(o,t),...r,"cmdk-list":"",role:"listbox",tabIndex:-1,"aria-activedescendant":a,"aria-label":i,id:l.listId},H(e,e=>c.createElement("div",{ref:(0,d.F)(s,l.listInnerRef),"cmdk-list-sizer":""},e)))}),O=c.forwardRef((e,t)=>{let{open:n,onOpenChange:i,overlayClassName:r,contentClassName:o,container:s,...a}=e;return c.createElement(l.fC,{open:n,onOpenChange:i},c.createElement(l.h_,{container:s},c.createElement(l.aV,{"cmdk-overlay":"",className:r}),c.createElement(l.VY,{"aria-label":e.label,"cmdk-dialog":"",className:o},c.createElement(M,{ref:t,...a}))))}),j=Object.assign(M,{List:A,Item:S,Input:E,Group:C,Separator:T,Dialog:O,Empty:c.forwardRef((e,t)=>N(e=>0===e.filtered.count)?c.createElement(h.WV.div,{ref:t,...e,"cmdk-empty":"",role:"presentation"}):null),Loading:c.forwardRef((e,t)=>{let{progress:n,children:i,label:r="Loading...",...o}=e;return c.createElement(h.WV.div,{ref:t,...o,"cmdk-loading":"",role:"progressbar","aria-valuenow":n,"aria-valuemin":0,"aria-valuemax":100,"aria-label":r},H(e,e=>c.createElement("div",{"aria-hidden":!0},e)))})});function P(e){let t=c.useRef(e);return I(()=>{t.current=e}),t}var I="undefined"==typeof window?c.useEffect:c.useLayoutEffect;function $(e){let t=c.useRef();return void 0===t.current&&(t.current=e()),t}function N(e){let t=_(),n=()=>e(t.snapshot());return c.useSyncExternalStore(t.subscribe,n,n)}function L(e,t,n,i=[]){let r=c.useRef(),o=w();return I(()=>{var s;let a=(()=>{var e;for(let t of n){if("string"==typeof t)return t.trim();if("object"==typeof t&&"current"in t)return t.current?null==(e=t.current.textContent)?void 0:e.trim():r.current}})(),l=i.map(e=>e.trim());o.value(e,a,l),null==(s=t.current)||s.setAttribute(b,a),r.current=a}),r}var D=()=>{let[e,t]=c.useState(),n=$(()=>new Map);return I(()=>{n.current.forEach(e=>e()),n.current=new Map},[e]),(e,i)=>{n.current.set(e,i),t({})}};function H({asChild:e,children:t},n){let i;return e&&c.isValidElement(t)?c.cloneElement("function"==typeof(i=t.type)?i(t.props):"render"in i?i.render(t.props):t,{ref:t.ref},n(t.props.children)):n(t)}var R={position:"absolute",width:"1px",height:"1px",padding:"0",margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",borderWidth:"0"}},479:function(e,t,n){"use strict";function i(){var e=arguments[0];"string"==typeof e&&(e=document.createElement(e));var t=1,n=arguments[1];if(n&&"object"==typeof n&&null==n.nodeType&&!Array.isArray(n)){for(var i in n)if(Object.prototype.hasOwnProperty.call(n,i)){var r=n[i];"string"==typeof r?e.setAttribute(i,r):null!=r&&(e[i]=r)}t++}for(;t<arguments.length;t++)!function e(t,n){if("string"==typeof n)t.appendChild(document.createTextNode(n));else if(null==n);else if(null!=n.nodeType)t.appendChild(n);else if(Array.isArray(n))for(var i=0;i<n.length;i++)e(t,n[i]);else throw RangeError("Unsupported child node: "+n)}(e,arguments[t]);return e}n.d(t,{Z:function(){return i}})},20517:function(e,t,n){"use strict";n.d(t,{Z:function(){return i}});var i=function(e,t,n){var i=null,r=null,o=function(){i&&(clearTimeout(i),r=null,i=null)},s=function(){if(!t)return e.apply(this,arguments);var s=this,a=arguments,l=n&&!i;if(o(),r=function(){e.apply(s,a)},i=setTimeout(function(){if(i=null,!l){var e=r;return r=null,e()}},t),l)return r()};return s.cancel=o,s.flush=function(){var e=r;o(),e&&e()},s}},55929:function(e,t,n){"use strict";n.d(t,{D:function(){return r}});var i=n(92684);function r(e,t){var n;let r,f;let p=null!==(n=null==t?void 0:t.additionalDigits)&&void 0!==n?n:2,m=function(e){let t;let n={},i=e.split(o.dateTimeDelimiter);if(i.length>2)return n;if(/:/.test(i[0])?t=i[0]:(n.date=i[0],t=i[1],o.timeZoneDelimiter.test(n.date)&&(n.date=e.split(o.timeZoneDelimiter)[0],t=e.substr(n.date.length,e.length))),t){let e=o.timezone.exec(t);e?(n.time=t.replace(e[1],""),n.timezone=e[1]):n.time=t}return n}(e);if(m.date){let e=function(e,t){let n=RegExp("^(?:(\\d{4}|[+-]\\d{"+(4+t)+"})|(\\d{2}|[+-]\\d{"+(2+t)+"})$)"),i=e.match(n);if(!i)return{year:NaN,restDateString:""};let r=i[1]?parseInt(i[1]):null,o=i[2]?parseInt(i[2]):null;return{year:null===o?r:100*o,restDateString:e.slice((i[1]||i[2]).length)}}(m.date,p);r=function(e,t){if(null===t)return new Date(NaN);let n=e.match(s);if(!n)return new Date(NaN);let i=!!n[4],r=c(n[1]),o=c(n[2])-1,a=c(n[3]),l=c(n[4]),h=c(n[5])-1;if(i)return l>=1&&l<=53&&h>=0&&h<=6?function(e,t,n){let i=new Date(0);i.setUTCFullYear(e,0,4);let r=i.getUTCDay()||7;return i.setUTCDate(i.getUTCDate()+((t-1)*7+n+1-r)),i}(t,l,h):new Date(NaN);{let e=new Date(0);return o>=0&&o<=11&&a>=1&&a<=(u[o]||(d(t)?29:28))&&r>=1&&r<=(d(t)?366:365)?(e.setUTCFullYear(t,o,Math.max(r,a)),e):new Date(NaN)}}(e.restDateString,e.year)}if(!r||isNaN(r.getTime()))return new Date(NaN);let g=r.getTime(),v=0;if(m.time&&isNaN(v=function(e){let t=e.match(a);if(!t)return NaN;let n=h(t[1]),r=h(t[2]),o=h(t[3]);return(24===n?0===r&&0===o:o>=0&&o<60&&r>=0&&r<60&&n>=0&&n<25)?n*i.vh+r*i.yJ+1e3*o:NaN}(m.time)))return new Date(NaN);if(m.timezone){if(isNaN(f=function(e){if("Z"===e)return 0;let t=e.match(l);if(!t)return 0;let n="+"===t[1]?-1:1,r=parseInt(t[2]),o=t[3]&&parseInt(t[3])||0;return o>=0&&o<=59?n*(r*i.vh+o*i.yJ):NaN}(m.timezone)))return new Date(NaN)}else{let e=new Date(g+v),t=new Date(0);return t.setFullYear(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()),t.setHours(e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),e.getUTCMilliseconds()),t}return new Date(g+v+f)}let o={dateTimeDelimiter:/[T ]/,timeZoneDelimiter:/[Z ]/i,timezone:/([Z+-].*)$/},s=/^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,a=/^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,l=/^([+-])(\d{2})(?::?(\d{2}))?$/;function c(e){return e?parseInt(e):1}function h(e){return e&&parseFloat(e.replace(",","."))||0}let u=[31,null,31,30,31,30,31,31,30,31,30,31];function d(e){return e%400==0||e%4==0&&e%100!=0}},72177:function(e,t,n){"use strict";n.d(t,{UG:function(){return nO}});var i={};n.r(i),n.d(i,{boolean:function(){return g},booleanish:function(){return v},commaOrSpaceSeparated:function(){return k},commaSeparated:function(){return w},number:function(){return y},overloadedBoolean:function(){return b},spaceSeparated:function(){return x}});var r={};n.r(r),n.d(r,{attentionMarkers:function(){return tC},contentInitial:function(){return tw},disable:function(){return tT},document:function(){return tx},flow:function(){return t_},flowInitial:function(){return tk},insideSpan:function(){return tS},string:function(){return tz},text:function(){return tM}});let o=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,s=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,a={};function l(e,t){return((t||a).jsx?s:o).test(e)}let c=/[ \t\n\f\r]/g;function h(e){return""===e.replace(c,"")}class u{constructor(e,t,n){this.normal=t,this.property=e,n&&(this.space=n)}}function d(e,t){let n={},i={};for(let t of e)Object.assign(n,t.property),Object.assign(i,t.normal);return new u(n,i,t)}function f(e){return e.toLowerCase()}u.prototype.normal={},u.prototype.property={},u.prototype.space=void 0;class p{constructor(e,t){this.attribute=t,this.property=e}}p.prototype.attribute="",p.prototype.booleanish=!1,p.prototype.boolean=!1,p.prototype.commaOrSpaceSeparated=!1,p.prototype.commaSeparated=!1,p.prototype.defined=!1,p.prototype.mustUseProperty=!1,p.prototype.number=!1,p.prototype.overloadedBoolean=!1,p.prototype.property="",p.prototype.spaceSeparated=!1,p.prototype.space=void 0;let m=0,g=_(),v=_(),b=_(),y=_(),x=_(),w=_(),k=_();function _(){return 2**++m}let z=Object.keys(i);class M extends p{constructor(e,t,n,r){var o,s;let a=-1;if(super(e,t),r&&(this.space=r),"number"==typeof n)for(;++a<z.length;){let e=z[a];o=z[a],(s=(n&i[e])===i[e])&&(this[o]=s)}}}function S(e){let t={},n={};for(let[i,r]of Object.entries(e.properties)){let o=new M(i,e.transform(e.attributes||{},i),r,e.space);e.mustUseProperty&&e.mustUseProperty.includes(i)&&(o.mustUseProperty=!0),t[i]=o,n[f(i)]=i,n[f(o.attribute)]=i}return new u(t,n,e.space)}M.prototype.defined=!0;let C=S({properties:{ariaActiveDescendant:null,ariaAtomic:v,ariaAutoComplete:null,ariaBusy:v,ariaChecked:v,ariaColCount:y,ariaColIndex:y,ariaColSpan:y,ariaControls:x,ariaCurrent:null,ariaDescribedBy:x,ariaDetails:null,ariaDisabled:v,ariaDropEffect:x,ariaErrorMessage:null,ariaExpanded:v,ariaFlowTo:x,ariaGrabbed:v,ariaHasPopup:null,ariaHidden:v,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:x,ariaLevel:y,ariaLive:null,ariaModal:v,ariaMultiLine:v,ariaMultiSelectable:v,ariaOrientation:null,ariaOwns:x,ariaPlaceholder:null,ariaPosInSet:y,ariaPressed:v,ariaReadOnly:v,ariaRelevant:null,ariaRequired:v,ariaRoleDescription:x,ariaRowCount:y,ariaRowIndex:y,ariaRowSpan:y,ariaSelected:v,ariaSetSize:y,ariaSort:null,ariaValueMax:y,ariaValueMin:y,ariaValueNow:y,ariaValueText:null,role:null},transform:(e,t)=>"role"===t?t:"aria-"+t.slice(4).toLowerCase()});function T(e,t){return t in e?e[t]:t}function E(e,t){return T(e,t.toLowerCase())}let A=S({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:w,acceptCharset:x,accessKey:x,action:null,allow:null,allowFullScreen:g,allowPaymentRequest:g,allowUserMedia:g,alpha:g,alt:null,as:null,async:g,autoCapitalize:null,autoComplete:x,autoFocus:g,autoPlay:g,blocking:x,capture:null,charSet:null,checked:g,cite:null,className:x,closedBy:null,colorSpace:null,cols:y,colSpan:y,command:null,commandFor:null,content:null,contentEditable:v,controls:g,controlsList:x,coords:y|w,crossOrigin:null,data:null,dateTime:null,decoding:null,default:g,defer:g,dir:null,dirName:null,disabled:g,download:b,draggable:v,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:g,formTarget:null,headers:x,height:y,hidden:b,high:y,href:null,hrefLang:null,htmlFor:x,httpEquiv:x,id:null,imageSizes:null,imageSrcSet:null,inert:g,inputMode:null,integrity:null,is:null,isMap:g,itemId:null,itemProp:x,itemRef:x,itemScope:g,itemType:x,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:g,low:y,manifest:null,max:null,maxLength:y,media:null,method:null,min:null,minLength:y,multiple:g,muted:g,name:null,nonce:null,noModule:g,noValidate:g,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:g,optimum:y,pattern:null,ping:x,placeholder:null,playsInline:g,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:g,referrerPolicy:null,rel:x,required:g,reversed:g,rows:y,rowSpan:y,sandbox:x,scope:null,scoped:g,seamless:g,selected:g,shadowRootClonable:g,shadowRootCustomElementRegistry:g,shadowRootDelegatesFocus:g,shadowRootMode:null,shadowRootSerializable:g,shape:null,size:y,sizes:null,slot:null,span:y,spellCheck:v,src:null,srcDoc:null,srcLang:null,srcSet:null,start:y,step:null,style:null,tabIndex:y,target:null,title:null,translate:null,type:null,typeMustMatch:g,useMap:null,value:v,width:y,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:x,axis:null,background:null,bgColor:null,border:y,borderColor:null,bottomMargin:y,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:g,declare:g,event:null,face:null,frame:null,frameBorder:null,hSpace:y,leftMargin:y,link:null,longDesc:null,lowSrc:null,marginHeight:y,marginWidth:y,noResize:g,noHref:g,noShade:g,noWrap:g,object:null,profile:null,prompt:null,rev:null,rightMargin:y,rules:null,scheme:null,scrolling:v,standby:null,summary:null,text:null,topMargin:y,valueType:null,version:null,vAlign:null,vLink:null,vSpace:y,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:g,disablePictureInPicture:g,disableRemotePlayback:g,exportParts:w,part:x,prefix:null,property:null,results:y,security:null,unselectable:null},space:"html",transform:E}),O=S({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:k,accentHeight:y,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:y,amplitude:y,arabicForm:null,ascent:y,attributeName:null,attributeType:null,azimuth:y,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:y,by:null,calcMode:null,capHeight:y,className:x,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:y,diffuseConstant:y,direction:null,display:null,dur:null,divisor:y,dominantBaseline:null,download:g,dx:null,dy:null,edgeMode:null,editable:null,elevation:y,enableBackground:null,end:null,event:null,exponent:y,externalResourcesRequired:null,fill:null,fillOpacity:y,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:w,g2:w,glyphName:w,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:y,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:y,horizOriginX:y,horizOriginY:y,id:null,ideographic:y,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:y,k:y,k1:y,k2:y,k3:y,k4:y,kernelMatrix:k,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:y,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:y,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:y,overlineThickness:y,paintOrder:null,panose1:null,path:null,pathLength:y,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:x,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:y,pointsAtY:y,pointsAtZ:y,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:k,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:k,rev:k,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:k,requiredFeatures:k,requiredFonts:k,requiredFormats:k,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:y,specularExponent:y,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:y,strikethroughThickness:y,string:null,stroke:null,strokeDashArray:k,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:y,strokeOpacity:y,strokeWidth:null,style:null,surfaceScale:y,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:k,tabIndex:y,tableValues:null,target:null,targetX:y,targetY:y,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:k,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:y,underlineThickness:y,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:y,values:null,vAlphabetic:y,vMathematical:y,vectorEffect:null,vHanging:y,vIdeographic:y,version:null,vertAdvY:y,vertOriginX:y,vertOriginY:y,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:y,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:T}),j=S({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform:(e,t)=>"xlink:"+t.slice(5).toLowerCase()}),P=S({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:E}),I=S({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform:(e,t)=>"xml:"+t.slice(3).toLowerCase()}),$=d([C,A,j,P,I],"html"),N=d([C,O,j,P,I],"svg"),L=/[A-Z]/g,D=/-[a-z]/g,H=/^data[-\w.:]+$/i;function R(e){return"-"+e.toLowerCase()}function B(e){return e.charAt(1).toUpperCase()}let V={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var F=n(14228);let U=q("end"),W=q("start");function q(e){return function(t){let n=t&&t.position&&t.position[e]||{};if("number"==typeof n.line&&n.line>0&&"number"==typeof n.column&&n.column>0)return{line:n.line,column:n.column,offset:"number"==typeof n.offset&&n.offset>-1?n.offset:void 0}}}function J(e){return e&&"object"==typeof e?"position"in e||"type"in e?Y(e.position):"start"in e||"end"in e?Y(e):"line"in e||"column"in e?Z(e):"":""}function Z(e){return Q(e&&e.line)+":"+Q(e&&e.column)}function Y(e){return Z(e&&e.start)+"-"+Z(e&&e.end)}function Q(e){return e&&"number"==typeof e?e:1}class X extends Error{constructor(e,t,n){super(),"string"==typeof t&&(n=t,t=void 0);let i="",r={},o=!1;if(t&&(r="line"in t&&"column"in t?{place:t}:"start"in t&&"end"in t?{place:t}:"type"in t?{ancestors:[t],place:t.position}:{...t}),"string"==typeof e?i=e:!r.cause&&e&&(o=!0,i=e.message,r.cause=e),!r.ruleId&&!r.source&&"string"==typeof n){let e=n.indexOf(":");-1===e?r.ruleId=n:(r.source=n.slice(0,e),r.ruleId=n.slice(e+1))}if(!r.place&&r.ancestors&&r.ancestors){let e=r.ancestors[r.ancestors.length-1];e&&(r.place=e.position)}let s=r.place&&"start"in r.place?r.place.start:r.place;this.ancestors=r.ancestors||void 0,this.cause=r.cause||void 0,this.column=s?s.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=s?s.line:void 0,this.name=J(r.place)||"1:1",this.place=r.place||void 0,this.reason=this.message,this.ruleId=r.ruleId||void 0,this.source=r.source||void 0,this.stack=o&&r.cause&&"string"==typeof r.cause.stack?r.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}}X.prototype.file="",X.prototype.name="",X.prototype.reason="",X.prototype.message="",X.prototype.stack="",X.prototype.column=void 0,X.prototype.line=void 0,X.prototype.ancestors=void 0,X.prototype.cause=void 0,X.prototype.fatal=void 0,X.prototype.place=void 0,X.prototype.ruleId=void 0,X.prototype.source=void 0;let G={}.hasOwnProperty,K=new Map,ee=/[A-Z]/g,et=new Set(["table","tbody","thead","tfoot","tr"]),en=new Set(["td","th"]),ei="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function er(e,t,n){return"element"===t.type?function(e,t,n){let i=e.schema,r=i;"svg"===t.tagName.toLowerCase()&&"html"===i.space&&(r=N,e.schema=r),e.ancestors.push(t);let o=el(e,t.tagName,!1),s=function(e,t){let n,i;let r={};for(i in t.properties)if("children"!==i&&G.call(t.properties,i)){let o=function(e,t,n){let i=function(e,t){let n=f(t),i=t,r=p;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&"data"===n.slice(0,4)&&H.test(t)){if("-"===t.charAt(4)){let e=t.slice(5).replace(D,B);i="data"+e.charAt(0).toUpperCase()+e.slice(1)}else{let e=t.slice(4);if(!D.test(e)){let n=e.replace(L,R);"-"!==n.charAt(0)&&(n="-"+n),t="data"+n}}r=M}return new r(i,t)}(e.schema,t);if(!(null==n||"number"==typeof n&&Number.isNaN(n))){if(Array.isArray(n)&&(n=i.commaSeparated?function(e,t){let n={};return(""===e[e.length-1]?[...e,""]:e).join((n.padRight?" ":"")+","+(!1===n.padLeft?"":" ")).trim()}(n):n.join(" ").trim()),"style"===i.property){let t="object"==typeof n?n:function(e,t){try{return F(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return{};let t=new X("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:n,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw t.file=e.filePath||void 0,t.url=ei+"#cannot-parse-style-attribute",t}}(e,String(n));return"css"===e.stylePropertyNameCase&&(t=function(e){let t;let n={};for(t in e)G.call(e,t)&&(n[function(e){let t=e.replace(ee,eh);return"ms-"===t.slice(0,3)&&(t="-"+t),t}(t)]=e[t]);return n}(t)),["style",t]}return["react"===e.elementAttributeNameCase&&i.space?V[i.property]||i.property:i.attribute,n]}}(e,i,t.properties[i]);if(o){let[i,s]=o;e.tableCellAlignToStyle&&"align"===i&&"string"==typeof s&&en.has(t.tagName)?n=s:r[i]=s}}return n&&((r.style||(r.style={}))["css"===e.stylePropertyNameCase?"text-align":"textAlign"]=n),r}(e,t),a=ea(e,t);return et.has(t.tagName)&&(a=a.filter(function(e){return"string"!=typeof e||!("object"==typeof e?"text"===e.type&&h(e.value):h(e))})),eo(e,s,o,t),es(s,a),e.ancestors.pop(),e.schema=i,e.create(t,o,s,n)}(e,t,n):"mdxFlowExpression"===t.type||"mdxTextExpression"===t.type?function(e,t){if(t.data&&t.data.estree&&e.evaluater){let n=t.data.estree.body[0];return n.type,e.evaluater.evaluateExpression(n.expression)}ec(e,t.position)}(e,t):"mdxJsxFlowElement"===t.type||"mdxJsxTextElement"===t.type?function(e,t,n){let i=e.schema,r=i;"svg"===t.name&&"html"===i.space&&(r=N,e.schema=r),e.ancestors.push(t);let o=null===t.name?e.Fragment:el(e,t.name,!0),s=function(e,t){let n={};for(let i of t.attributes)if("mdxJsxExpressionAttribute"===i.type){if(i.data&&i.data.estree&&e.evaluater){let t=i.data.estree.body[0];t.type;let r=t.expression;r.type;let o=r.properties[0];o.type,Object.assign(n,e.evaluater.evaluateExpression(o.argument))}else ec(e,t.position)}else{let r;let o=i.name;if(i.value&&"object"==typeof i.value){if(i.value.data&&i.value.data.estree&&e.evaluater){let t=i.value.data.estree.body[0];t.type,r=e.evaluater.evaluateExpression(t.expression)}else ec(e,t.position)}else r=null===i.value||i.value;n[o]=r}return n}(e,t),a=ea(e,t);return eo(e,s,o,t),es(s,a),e.ancestors.pop(),e.schema=i,e.create(t,o,s,n)}(e,t,n):"mdxjsEsm"===t.type?function(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);ec(e,t.position)}(e,t):"root"===t.type?function(e,t,n){let i={};return es(i,ea(e,t)),e.create(t,e.Fragment,i,n)}(e,t,n):"text"===t.type?t.value:void 0}function eo(e,t,n,i){"string"!=typeof n&&n!==e.Fragment&&e.passNode&&(t.node=i)}function es(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n)}}function ea(e,t){let n=[],i=-1,r=e.passKeys?new Map:K;for(;++i<t.children.length;){let o;let s=t.children[i];if(e.passKeys){let e="element"===s.type?s.tagName:"mdxJsxFlowElement"===s.type||"mdxJsxTextElement"===s.type?s.name:void 0;if(e){let t=r.get(e)||0;o=e+"-"+t,r.set(e,t+1)}}let a=er(e,s,o);void 0!==a&&n.push(a)}return n}function el(e,t,n){let i;if(n){if(t.includes(".")){let e;let n=t.split("."),r=-1;for(;++r<n.length;){let t=l(n[r])?{type:"Identifier",name:n[r]}:{type:"Literal",value:n[r]};e=e?{type:"MemberExpression",object:e,property:t,computed:!!(r&&"Literal"===t.type),optional:!1}:t}i=e}else i=l(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t}}else i={type:"Literal",value:t};if("Literal"===i.type){let t=i.value;return G.call(e.components,t)?e.components[t]:t}if(e.evaluater)return e.evaluater.evaluateExpression(i);ec(e)}function ec(e,t){let n=new X("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=ei+"#cannot-handle-mdx-estrees-without-createevaluater",n}function eh(e){return"-"+e.toLowerCase()}let eu={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};var ed=n(52676);n(75271);let ef={};function ep(e,t,n){if(e&&"object"==typeof e){if("value"in e)return"html"!==e.type||n?e.value:"";if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return em(e.children,t,n)}return Array.isArray(e)?em(e,t,n):""}function em(e,t,n){let i=[],r=-1;for(;++r<e.length;)i[r]=ep(e[r],t,n);return i.join("")}function eg(e,t,n,i){let r;let o=e.length,s=0;if(t=t<0?-t>o?0:o+t:t>o?o:t,n=n>0?n:0,i.length<1e4)(r=Array.from(i)).unshift(t,n),e.splice(...r);else for(n&&e.splice(t,n);s<i.length;)(r=i.slice(s,s+1e4)).unshift(t,0),e.splice(...r),s+=1e4,t+=1e4}function ev(e,t){return e.length>0?(eg(e,e.length,0,t),e):t}class eb{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=null==t?Number.POSITIVE_INFINITY:t;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-(t||0),Number.POSITIVE_INFINITY);return n&&ey(this.left,n),i.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(e){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(e)}pushMany(e){this.setCursor(Number.POSITIVE_INFINITY),ey(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),ey(this.right,e.reverse())}setCursor(e){if(e!==this.left.length&&(!(e>this.left.length)||0!==this.right.length)&&(!(e<0)||0!==this.left.length)){if(e<this.left.length){let t=this.left.splice(e,Number.POSITIVE_INFINITY);ey(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,Number.POSITIVE_INFINITY);ey(this.left,t.reverse())}}}}function ey(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4}function ex(e){let t,n,i,r,o,s,a;let l={},c=-1,h=new eb(e);for(;++c<h.length;){for(;(c in l);)c=l[c];if(t=h.get(c),c&&"chunkFlow"===t[1].type&&"listItemPrefix"===h.get(c-1)[1].type&&((i=0)<(s=t[1]._tokenizer.events).length&&"lineEndingBlank"===s[i][1].type&&(i+=2),i<s.length&&"content"===s[i][1].type))for(;++i<s.length&&"content"!==s[i][1].type;)"chunkText"===s[i][1].type&&(s[i][1]._isInFirstContentOfListItem=!0,i++);if("enter"===t[0])t[1].contentType&&(Object.assign(l,function(e,t){let n,i;let r=e.get(t)[1],o=e.get(t)[2],s=t-1,a=[],l=r._tokenizer;!l&&(l=o.parser[r.contentType](r.start),r._contentTypeTextTrailing&&(l._contentTypeTextTrailing=!0));let c=l.events,h=[],u={},d=-1,f=r,p=0,m=0,g=[0];for(;f;){for(;e.get(++s)[1]!==f;);a.push(s),!f._tokenizer&&(n=o.sliceStream(f),f.next||n.push(null),i&&l.defineSkip(f.start),f._isInFirstContentOfListItem&&(l._gfmTasklistFirstContentOfListItem=!0),l.write(n),f._isInFirstContentOfListItem&&(l._gfmTasklistFirstContentOfListItem=void 0)),i=f,f=f.next}for(f=r;++d<c.length;)"exit"===c[d][0]&&"enter"===c[d-1][0]&&c[d][1].type===c[d-1][1].type&&c[d][1].start.line!==c[d][1].end.line&&(m=d+1,g.push(m),f._tokenizer=void 0,f.previous=void 0,f=f.next);for(l.events=[],f?(f._tokenizer=void 0,f.previous=void 0):g.pop(),d=g.length;d--;){let t=c.slice(g[d],g[d+1]),n=a.pop();h.push([n,n+t.length-1]),e.splice(n,2,t)}for(h.reverse(),d=-1;++d<h.length;)u[p+h[d][0]]=p+h[d][1],p+=h[d][1]-h[d][0]-1;return u}(h,c)),c=l[c],a=!0);else if(t[1]._container){for(i=c,n=void 0;i--;)if("lineEnding"===(r=h.get(i))[1].type||"lineEndingBlank"===r[1].type)"enter"===r[0]&&(n&&(h.get(n)[1].type="lineEndingBlank"),r[1].type="lineEnding",n=i);else if("linePrefix"===r[1].type||"listItemIndent"===r[1].type);else break;n&&(t[1].end={...h.get(n)[1].start},(o=h.slice(n,c)).unshift(t),h.splice(n,c-n+1,o))}}return eg(e,0,Number.POSITIVE_INFINITY,h.slice(0)),!a}let ew={}.hasOwnProperty,ek=eI(/[A-Za-z]/),e_=eI(/[\dA-Za-z]/),ez=eI(/[#-'*+\--9=?A-Z^-~]/);function eM(e){return null!==e&&(e<32||127===e)}let eS=eI(/\d/),eC=eI(/[\dA-Fa-f]/),eT=eI(/[!-/:-@[-`{-~]/);function eE(e){return null!==e&&e<-2}function eA(e){return null!==e&&(e<0||32===e)}function eO(e){return -2===e||-1===e||32===e}let ej=eI(/\p{P}|\p{S}/u),eP=eI(/\s/);function eI(e){return function(t){return null!==t&&t>-1&&e.test(String.fromCharCode(t))}}function e$(e,t,n,i){let r=i?i-1:Number.POSITIVE_INFINITY,o=0;return function(i){return eO(i)?(e.enter(n),function i(s){return eO(s)&&o++<r?(e.consume(s),i):(e.exit(n),t(s))}(i)):t(i)}}let eN={tokenize:function(e){let t;let n=e.attempt(this.parser.constructs.contentInitial,function(t){if(null===t){e.consume(t);return}return e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),e$(e,n,"linePrefix")},function(n){return e.enter("paragraph"),function n(i){let r=e.enter("chunkText",{contentType:"text",previous:t});return t&&(t.next=r),t=r,function t(i){if(null===i){e.exit("chunkText"),e.exit("paragraph"),e.consume(i);return}return eE(i)?(e.consume(i),e.exit("chunkText"),n):(e.consume(i),t)}(i)}(n)});return n}},eL={tokenize:function(e){let t,n,i;let r=this,o=[],s=0;return a;function a(t){if(s<o.length){let n=o[s];return r.containerState=n[1],e.attempt(n[0].continuation,l,c)(t)}return c(t)}function l(e){if(s++,r.containerState._closeFlow){let n;r.containerState._closeFlow=void 0,t&&v();let i=r.events.length,o=i;for(;o--;)if("exit"===r.events[o][0]&&"chunkFlow"===r.events[o][1].type){n=r.events[o][1].end;break}g(s);let a=i;for(;a<r.events.length;)r.events[a][1].end={...n},a++;return eg(r.events,o+1,0,r.events.slice(i)),r.events.length=a,c(e)}return a(e)}function c(n){if(s===o.length){if(!t)return d(n);if(t.currentConstruct&&t.currentConstruct.concrete)return p(n);r.interrupt=!!(t.currentConstruct&&!t._gfmTableDynamicInterruptHack)}return r.containerState={},e.check(eD,h,u)(n)}function h(e){return t&&v(),g(s),d(e)}function u(e){return r.parser.lazy[r.now().line]=s!==o.length,i=r.now().offset,p(e)}function d(t){return r.containerState={},e.attempt(eD,f,p)(t)}function f(e){return s++,o.push([r.currentConstruct,r.containerState]),d(e)}function p(i){if(null===i){t&&v(),g(0),e.consume(i);return}return t=t||r.parser.flow(r.now()),e.enter("chunkFlow",{_tokenizer:t,contentType:"flow",previous:n}),function t(n){if(null===n){m(e.exit("chunkFlow"),!0),g(0),e.consume(n);return}return eE(n)?(e.consume(n),m(e.exit("chunkFlow")),s=0,r.interrupt=void 0,a):(e.consume(n),t)}(i)}function m(e,o){let a=r.sliceStream(e);if(o&&a.push(null),e.previous=n,n&&(n.next=e),n=e,t.defineSkip(e.start),t.write(a),r.parser.lazy[e.start.line]){let e,n,o=t.events.length;for(;o--;)if(t.events[o][1].start.offset<i&&(!t.events[o][1].end||t.events[o][1].end.offset>i))return;let a=r.events.length,l=a;for(;l--;)if("exit"===r.events[l][0]&&"chunkFlow"===r.events[l][1].type){if(e){n=r.events[l][1].end;break}e=!0}for(g(s),o=a;o<r.events.length;)r.events[o][1].end={...n},o++;eg(r.events,l+1,0,r.events.slice(a)),r.events.length=o}}function g(t){let n=o.length;for(;n-- >t;){let t=o[n];r.containerState=t[1],t[0].exit.call(r,e)}o.length=t}function v(){t.write([null]),n=void 0,t=void 0,r.containerState._closeFlow=void 0}}},eD={tokenize:function(e,t,n){return e$(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}},eH={partial:!0,tokenize:function(e,t,n){return function(t){return eO(t)?e$(e,i,"linePrefix")(t):i(t)};function i(e){return null===e||eE(e)?t(e):n(e)}}},eR={resolve:function(e){return ex(e),e},tokenize:function(e,t){let n;return function(t){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(t)};function i(t){return null===t?r(t):eE(t)?e.check(eB,o,r)(t):(e.consume(t),i)}function r(n){return e.exit("chunkContent"),e.exit("content"),t(n)}function o(t){return e.consume(t),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}},eB={partial:!0,tokenize:function(e,t,n){let i=this;return function(t){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),e$(e,r,"linePrefix")};function r(r){if(null===r||eE(r))return n(r);let o=i.events[i.events.length-1];return!i.parser.constructs.disable.null.includes("codeIndented")&&o&&"linePrefix"===o[1].type&&o[2].sliceSerialize(o[1],!0).length>=4?t(r):e.interrupt(i.parser.constructs.flow,n,t)(r)}}},eV={tokenize:function(e){let t=this,n=e.attempt(eH,function(i){if(null===i){e.consume(i);return}return e.enter("lineEndingBlank"),e.consume(i),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n},e.attempt(this.parser.constructs.flowInitial,i,e$(e,e.attempt(this.parser.constructs.flow,i,e.attempt(eR,i)),"linePrefix")));return n;function i(i){if(null===i){e.consume(i);return}return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),t.currentConstruct=void 0,n}}},eF={resolveAll:eJ()},eU=eq("string"),eW=eq("text");function eq(e){return{resolveAll:eJ("text"===e?eZ:void 0),tokenize:function(t){let n=this,i=this.parser.constructs[e],r=t.attempt(i,o,s);return o;function o(e){return l(e)?r(e):s(e)}function s(e){if(null===e){t.consume(e);return}return t.enter("data"),t.consume(e),a}function a(e){return l(e)?(t.exit("data"),r(e)):(t.consume(e),a)}function l(e){if(null===e)return!0;let t=i[e],r=-1;if(t)for(;++r<t.length;){let e=t[r];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}}function eJ(e){return function(t,n){let i,r=-1;for(;++r<=t.length;)void 0===i?t[r]&&"data"===t[r][1].type&&(i=r,r++):t[r]&&"data"===t[r][1].type||(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function eZ(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||"lineEnding"===e[n][1].type)&&"data"===e[n-1][1].type){let i;let r=e[n-1][1],o=t.sliceStream(r),s=o.length,a=-1,l=0;for(;s--;){let e=o[s];if("string"==typeof e){for(a=e.length;32===e.charCodeAt(a-1);)l++,a--;if(a)break;a=-1}else if(-2===e)i=!0,l++;else if(-1===e);else{s++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let o={type:n===e.length||i||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:s?a:r.start._bufferIndex+a,_index:r.start._index+s,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...o.start},r.start.offset===r.end.offset?Object.assign(r,o):(e.splice(n,0,["enter",o,t],["exit",o,t]),n+=2)}n++}return e}let eY={name:"thematicBreak",tokenize:function(e,t,n){let i,r=0;return function(o){return e.enter("thematicBreak"),i=o,function o(s){return s===i?(e.enter("thematicBreakSequence"),function t(n){return n===i?(e.consume(n),r++,t):(e.exit("thematicBreakSequence"),eO(n)?e$(e,o,"whitespace")(n):o(n))}(s)):r>=3&&(null===s||eE(s))?(e.exit("thematicBreak"),t(s)):n(s)}(o)}}},eQ={continuation:{tokenize:function(e,t,n){let i=this;return i.containerState._closeFlow=void 0,e.check(eH,function(n){return i.containerState.furtherBlankLines=i.containerState.furtherBlankLines||i.containerState.initialBlankLine,e$(e,t,"listItemIndent",i.containerState.size+1)(n)},function(n){return i.containerState.furtherBlankLines||!eO(n)?(i.containerState.furtherBlankLines=void 0,i.containerState.initialBlankLine=void 0,r(n)):(i.containerState.furtherBlankLines=void 0,i.containerState.initialBlankLine=void 0,e.attempt(eG,t,r)(n))});function r(r){return i.containerState._closeFlow=!0,i.interrupt=void 0,e$(e,e.attempt(eQ,t,n),"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(r)}}},exit:function(e){e.exit(this.containerState.type)},name:"list",tokenize:function(e,t,n){let i=this,r=i.events[i.events.length-1],o=r&&"linePrefix"===r[1].type?r[2].sliceSerialize(r[1],!0).length:0,s=0;return function(t){let r=i.containerState.type||(42===t||43===t||45===t?"listUnordered":"listOrdered");if("listUnordered"===r?!i.containerState.marker||t===i.containerState.marker:eS(t)){if(i.containerState.type||(i.containerState.type=r,e.enter(r,{_container:!0})),"listUnordered"===r)return e.enter("listItemPrefix"),42===t||45===t?e.check(eY,n,a)(t):a(t);if(!i.interrupt||49===t)return e.enter("listItemPrefix"),e.enter("listItemValue"),function t(r){return eS(r)&&++s<10?(e.consume(r),t):(!i.interrupt||s<2)&&(i.containerState.marker?r===i.containerState.marker:41===r||46===r)?(e.exit("listItemValue"),a(r)):n(r)}(t)}return n(t)};function a(t){return e.enter("listItemMarker"),e.consume(t),e.exit("listItemMarker"),i.containerState.marker=i.containerState.marker||t,e.check(eH,i.interrupt?n:l,e.attempt(eX,h,c))}function l(e){return i.containerState.initialBlankLine=!0,o++,h(e)}function c(t){return eO(t)?(e.enter("listItemPrefixWhitespace"),e.consume(t),e.exit("listItemPrefixWhitespace"),h):n(t)}function h(n){return i.containerState.size=o+i.sliceSerialize(e.exit("listItemPrefix"),!0).length,t(n)}}},eX={partial:!0,tokenize:function(e,t,n){let i=this;return e$(e,function(e){let r=i.events[i.events.length-1];return!eO(e)&&r&&"listItemPrefixWhitespace"===r[1].type?t(e):n(e)},"listItemPrefixWhitespace",i.parser.constructs.disable.null.includes("codeIndented")?void 0:5)}},eG={partial:!0,tokenize:function(e,t,n){let i=this;return e$(e,function(e){let r=i.events[i.events.length-1];return r&&"listItemIndent"===r[1].type&&r[2].sliceSerialize(r[1],!0).length===i.containerState.size?t(e):n(e)},"listItemIndent",i.containerState.size+1)}},eK={continuation:{tokenize:function(e,t,n){let i=this;return function(t){return eO(t)?e$(e,r,"linePrefix",i.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(t):r(t)};function r(i){return e.attempt(eK,t,n)(i)}}},exit:function(e){e.exit("blockQuote")},name:"blockQuote",tokenize:function(e,t,n){let i=this;return function(t){if(62===t){let n=i.containerState;return n.open||(e.enter("blockQuote",{_container:!0}),n.open=!0),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(t),e.exit("blockQuoteMarker"),r}return n(t)};function r(n){return eO(n)?(e.enter("blockQuotePrefixWhitespace"),e.consume(n),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(n))}}};function e0(e,t,n,i,r,o,s,a,l){let c=l||Number.POSITIVE_INFINITY,h=0;return function(t){return 60===t?(e.enter(i),e.enter(r),e.enter(o),e.consume(t),e.exit(o),u):null===t||32===t||41===t||eM(t)?n(t):(e.enter(i),e.enter(s),e.enter(a),e.enter("chunkString",{contentType:"string"}),p(t))};function u(n){return 62===n?(e.enter(o),e.consume(n),e.exit(o),e.exit(r),e.exit(i),t):(e.enter(a),e.enter("chunkString",{contentType:"string"}),d(n))}function d(t){return 62===t?(e.exit("chunkString"),e.exit(a),u(t)):null===t||60===t||eE(t)?n(t):(e.consume(t),92===t?f:d)}function f(t){return 60===t||62===t||92===t?(e.consume(t),d):d(t)}function p(r){return!h&&(null===r||41===r||eA(r))?(e.exit("chunkString"),e.exit(a),e.exit(s),e.exit(i),t(r)):h<c&&40===r?(e.consume(r),h++,p):41===r?(e.consume(r),h--,p):null===r||32===r||40===r||eM(r)?n(r):(e.consume(r),92===r?m:p)}function m(t){return 40===t||41===t||92===t?(e.consume(t),p):p(t)}}function e1(e,t,n,i,r,o){let s;let a=this,l=0;return function(t){return e.enter(i),e.enter(r),e.consume(t),e.exit(r),e.enter(o),c};function c(u){return l>999||null===u||91===u||93===u&&!s||94===u&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(u):93===u?(e.exit(o),e.enter(r),e.consume(u),e.exit(r),e.exit(i),t):eE(u)?(e.enter("lineEnding"),e.consume(u),e.exit("lineEnding"),c):(e.enter("chunkString",{contentType:"string"}),h(u))}function h(t){return null===t||91===t||93===t||eE(t)||l++>999?(e.exit("chunkString"),c(t)):(e.consume(t),s||(s=!eO(t)),92===t?u:h)}function u(t){return 91===t||92===t||93===t?(e.consume(t),l++,h):h(t)}}function e3(e,t,n,i,r,o){let s;return function(t){return 34===t||39===t||40===t?(e.enter(i),e.enter(r),e.consume(t),e.exit(r),s=40===t?41:t,a):n(t)};function a(n){return n===s?(e.enter(r),e.consume(n),e.exit(r),e.exit(i),t):(e.enter(o),l(n))}function l(t){return t===s?(e.exit(o),a(s)):null===t?n(t):eE(t)?(e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),e$(e,l,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),c(t))}function c(t){return t===s||null===t||eE(t)?(e.exit("chunkString"),l(t)):(e.consume(t),92===t?h:c)}function h(t){return t===s||92===t?(e.consume(t),c):c(t)}}function e8(e,t){let n;return function i(r){return eE(r)?(e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),n=!0,i):eO(r)?e$(e,i,n?"linePrefix":"lineSuffix")(r):t(r)}}function e4(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}let e5={partial:!0,tokenize:function(e,t,n){return function(t){return eA(t)?e8(e,i)(t):n(t)};function i(t){return e3(e,r,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(t)}function r(t){return eO(t)?e$(e,o,"whitespace")(t):o(t)}function o(e){return null===e||eE(e)?t(e):n(e)}}},e2={name:"codeIndented",tokenize:function(e,t,n){let i=this;return function(t){return e.enter("codeIndented"),e$(e,r,"linePrefix",5)(t)};function r(t){let r=i.events[i.events.length-1];return r&&"linePrefix"===r[1].type&&r[2].sliceSerialize(r[1],!0).length>=4?function t(n){return null===n?o(n):eE(n)?e.attempt(e7,t,o)(n):(e.enter("codeFlowValue"),function n(i){return null===i||eE(i)?(e.exit("codeFlowValue"),t(i)):(e.consume(i),n)}(n))}(t):n(t)}function o(n){return e.exit("codeIndented"),t(n)}}},e7={partial:!0,tokenize:function(e,t,n){let i=this;return r;function r(t){return i.parser.lazy[i.now().line]?n(t):eE(t)?(e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),r):e$(e,o,"linePrefix",5)(t)}function o(e){let o=i.events[i.events.length-1];return o&&"linePrefix"===o[1].type&&o[2].sliceSerialize(o[1],!0).length>=4?t(e):eE(e)?r(e):n(e)}}},e6={name:"setextUnderline",resolveTo:function(e,t){let n,i,r,o=e.length;for(;o--;)if("enter"===e[o][0]){if("content"===e[o][1].type){n=o;break}"paragraph"===e[o][1].type&&(i=o)}else"content"===e[o][1].type&&e.splice(o,1),r||"definition"!==e[o][1].type||(r=o);let s={type:"setextHeading",start:{...e[n][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",r?(e.splice(i,0,["enter",s,t]),e.splice(r+1,0,["exit",e[n][1],t]),e[n][1].end={...e[r][1].end}):e[n][1]=s,e.push(["exit",s,t]),e},tokenize:function(e,t,n){let i;let r=this;return function(t){let s,a=r.events.length;for(;a--;)if("lineEnding"!==r.events[a][1].type&&"linePrefix"!==r.events[a][1].type&&"content"!==r.events[a][1].type){s="paragraph"===r.events[a][1].type;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter("setextHeadingLine"),i=t,e.enter("setextHeadingLineSequence"),function t(n){return n===i?(e.consume(n),t):(e.exit("setextHeadingLineSequence"),eO(n)?e$(e,o,"lineSuffix")(n):o(n))}(t)):n(t)};function o(i){return null===i||eE(i)?(e.exit("setextHeadingLine"),t(i)):n(i)}}},e9=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],te=["pre","script","style","textarea"],tt={partial:!0,tokenize:function(e,t,n){return function(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(eH,t,n)}}},tn={partial:!0,tokenize:function(e,t,n){let i=this;return function(t){return eE(t)?(e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),r):n(t)};function r(e){return i.parser.lazy[i.now().line]?n(e):t(e)}}},ti={partial:!0,tokenize:function(e,t,n){let i=this;return function(t){return null===t?n(t):(e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),r)};function r(e){return i.parser.lazy[i.now().line]?n(e):t(e)}}},tr={concrete:!0,name:"codeFenced",tokenize:function(e,t,n){let i;let r=this,o={partial:!0,tokenize:function(e,t,n){let o=0;return function(t){return e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),s};function s(t){return e.enter("codeFencedFence"),eO(t)?e$(e,l,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(t):l(t)}function l(t){return t===i?(e.enter("codeFencedFenceSequence"),function t(r){return r===i?(o++,e.consume(r),t):o>=a?(e.exit("codeFencedFenceSequence"),eO(r)?e$(e,c,"whitespace")(r):c(r)):n(r)}(t)):n(t)}function c(i){return null===i||eE(i)?(e.exit("codeFencedFence"),t(i)):n(i)}}},s=0,a=0;return function(t){return function(t){let o=r.events[r.events.length-1];return s=o&&"linePrefix"===o[1].type?o[2].sliceSerialize(o[1],!0).length:0,i=t,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),function t(r){return r===i?(a++,e.consume(r),t):a<3?n(r):(e.exit("codeFencedFenceSequence"),eO(r)?e$(e,l,"whitespace")(r):l(r))}(t)}(t)};function l(o){return null===o||eE(o)?(e.exit("codeFencedFence"),r.interrupt?t(o):e.check(ti,h,p)(o)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),function t(r){return null===r||eE(r)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),l(r)):eO(r)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),e$(e,c,"whitespace")(r)):96===r&&r===i?n(r):(e.consume(r),t)}(o))}function c(t){return null===t||eE(t)?l(t):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),function t(r){return null===r||eE(r)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),l(r)):96===r&&r===i?n(r):(e.consume(r),t)}(t))}function h(t){return e.attempt(o,p,u)(t)}function u(t){return e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),d}function d(t){return s>0&&eO(t)?e$(e,f,"linePrefix",s+1)(t):f(t)}function f(t){return null===t||eE(t)?e.check(ti,h,p)(t):(e.enter("codeFlowValue"),function t(n){return null===n||eE(n)?(e.exit("codeFlowValue"),f(n)):(e.consume(n),t)}(t))}function p(n){return e.exit("codeFenced"),t(n)}}},to=document.createElement("i");function ts(e){let t="&"+e+";";to.innerHTML=t;let n=to.textContent;return(59!==n.charCodeAt(n.length-1)||"semi"===e)&&n!==t&&n}let ta={name:"characterReference",tokenize:function(e,t,n){let i,r;let o=this,s=0;return function(t){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(t),e.exit("characterReferenceMarker"),a};function a(t){return 35===t?(e.enter("characterReferenceMarkerNumeric"),e.consume(t),e.exit("characterReferenceMarkerNumeric"),l):(e.enter("characterReferenceValue"),i=31,r=e_,c(t))}function l(t){return 88===t||120===t?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(t),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),i=6,r=eC,c):(e.enter("characterReferenceValue"),i=7,r=eS,c(t))}function c(a){if(59===a&&s){let i=e.exit("characterReferenceValue");return r!==e_||ts(o.sliceSerialize(i))?(e.enter("characterReferenceMarker"),e.consume(a),e.exit("characterReferenceMarker"),e.exit("characterReference"),t):n(a)}return r(a)&&s++<i?(e.consume(a),c):n(a)}}},tl={name:"characterEscape",tokenize:function(e,t,n){return function(t){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(t),e.exit("escapeMarker"),i};function i(i){return eT(i)?(e.enter("characterEscapeValue"),e.consume(i),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(i)}}},tc={name:"lineEnding",tokenize:function(e,t){return function(n){return e.enter("lineEnding"),e.consume(n),e.exit("lineEnding"),e$(e,t,"linePrefix")}}};function th(e,t,n){let i=[],r=-1;for(;++r<e.length;){let o=e[r].resolveAll;o&&!i.includes(o)&&(t=o(t,n),i.push(o))}return t}let tu={name:"labelEnd",resolveAll:function(e){let t=-1,n=[];for(;++t<e.length;){let i=e[t][1];if(n.push(e[t]),"labelImage"===i.type||"labelLink"===i.type||"labelEnd"===i.type){let e="labelImage"===i.type?4:2;i.type="data",t+=e}}return e.length!==n.length&&eg(e,0,e.length,n),e},resolveTo:function(e,t){let n,i,r,o,s=e.length,a=0;for(;s--;)if(n=e[s][1],i){if("link"===n.type||"labelLink"===n.type&&n._inactive)break;"enter"===e[s][0]&&"labelLink"===n.type&&(n._inactive=!0)}else if(r){if("enter"===e[s][0]&&("labelImage"===n.type||"labelLink"===n.type)&&!n._balanced&&(i=s,"labelLink"!==n.type)){a=2;break}}else"labelEnd"===n.type&&(r=s);let l={type:"labelLink"===e[i][1].type?"link":"image",start:{...e[i][1].start},end:{...e[e.length-1][1].end}},c={type:"label",start:{...e[i][1].start},end:{...e[r][1].end}},h={type:"labelText",start:{...e[i+a+2][1].end},end:{...e[r-2][1].start}};return o=ev(o=[["enter",l,t],["enter",c,t]],e.slice(i+1,i+a+3)),o=ev(o,[["enter",h,t]]),o=ev(o,th(t.parser.constructs.insideSpan.null,e.slice(i+a+4,r-3),t)),o=ev(o,[["exit",h,t],e[r-2],e[r-1],["exit",c,t]]),o=ev(o,e.slice(r+1)),o=ev(o,[["exit",l,t]]),eg(e,i,e.length,o),e},tokenize:function(e,t,n){let i,r;let o=this,s=o.events.length;for(;s--;)if(("labelImage"===o.events[s][1].type||"labelLink"===o.events[s][1].type)&&!o.events[s][1]._balanced){i=o.events[s][1];break}return function(t){return i?i._inactive?h(t):(r=o.parser.defined.includes(e4(o.sliceSerialize({start:i.end,end:o.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(t),e.exit("labelMarker"),e.exit("labelEnd"),a):n(t)};function a(t){return 40===t?e.attempt(td,c,r?c:h)(t):91===t?e.attempt(tf,c,r?l:h)(t):r?c(t):h(t)}function l(t){return e.attempt(tp,c,h)(t)}function c(e){return t(e)}function h(e){return i._balanced=!0,n(e)}}},td={tokenize:function(e,t,n){return function(t){return e.enter("resource"),e.enter("resourceMarker"),e.consume(t),e.exit("resourceMarker"),i};function i(t){return eA(t)?e8(e,r)(t):r(t)}function r(t){return 41===t?c(t):e0(e,o,s,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(t)}function o(t){return eA(t)?e8(e,a)(t):c(t)}function s(e){return n(e)}function a(t){return 34===t||39===t||40===t?e3(e,l,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(t):c(t)}function l(t){return eA(t)?e8(e,c)(t):c(t)}function c(i){return 41===i?(e.enter("resourceMarker"),e.consume(i),e.exit("resourceMarker"),e.exit("resource"),t):n(i)}}},tf={tokenize:function(e,t,n){let i=this;return function(t){return e1.call(i,e,r,o,"reference","referenceMarker","referenceString")(t)};function r(e){return i.parser.defined.includes(e4(i.sliceSerialize(i.events[i.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function o(e){return n(e)}}},tp={tokenize:function(e,t,n){return function(t){return e.enter("reference"),e.enter("referenceMarker"),e.consume(t),e.exit("referenceMarker"),i};function i(i){return 93===i?(e.enter("referenceMarker"),e.consume(i),e.exit("referenceMarker"),e.exit("reference"),t):n(i)}}},tm={name:"labelStartImage",resolveAll:tu.resolveAll,tokenize:function(e,t,n){let i=this;return function(t){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(t),e.exit("labelImageMarker"),r};function r(t){return 91===t?(e.enter("labelMarker"),e.consume(t),e.exit("labelMarker"),e.exit("labelImage"),o):n(t)}function o(e){return 94===e&&"_hiddenFootnoteSupport"in i.parser.constructs?n(e):t(e)}}};function tg(e){return null===e||eA(e)||eP(e)?1:ej(e)?2:void 0}let tv={name:"attention",resolveAll:function(e,t){let n,i,r,o,s,a,l,c,h=-1;for(;++h<e.length;)if("enter"===e[h][0]&&"attentionSequence"===e[h][1].type&&e[h][1]._close){for(n=h;n--;)if("exit"===e[n][0]&&"attentionSequence"===e[n][1].type&&e[n][1]._open&&t.sliceSerialize(e[n][1]).charCodeAt(0)===t.sliceSerialize(e[h][1]).charCodeAt(0)){if((e[n][1]._close||e[h][1]._open)&&(e[h][1].end.offset-e[h][1].start.offset)%3&&!((e[n][1].end.offset-e[n][1].start.offset+e[h][1].end.offset-e[h][1].start.offset)%3))continue;a=e[n][1].end.offset-e[n][1].start.offset>1&&e[h][1].end.offset-e[h][1].start.offset>1?2:1;let u={...e[n][1].end},d={...e[h][1].start};tb(u,-a),tb(d,a),o={type:a>1?"strongSequence":"emphasisSequence",start:u,end:{...e[n][1].end}},s={type:a>1?"strongSequence":"emphasisSequence",start:{...e[h][1].start},end:d},r={type:a>1?"strongText":"emphasisText",start:{...e[n][1].end},end:{...e[h][1].start}},i={type:a>1?"strong":"emphasis",start:{...o.start},end:{...s.end}},e[n][1].end={...o.start},e[h][1].start={...s.end},l=[],e[n][1].end.offset-e[n][1].start.offset&&(l=ev(l,[["enter",e[n][1],t],["exit",e[n][1],t]])),l=ev(l,[["enter",i,t],["enter",o,t],["exit",o,t],["enter",r,t]]),l=ev(l,th(t.parser.constructs.insideSpan.null,e.slice(n+1,h),t)),l=ev(l,[["exit",r,t],["enter",s,t],["exit",s,t],["exit",i,t]]),e[h][1].end.offset-e[h][1].start.offset?(c=2,l=ev(l,[["enter",e[h][1],t],["exit",e[h][1],t]])):c=0,eg(e,n-1,h-n+3,l),h=n+l.length-c-2;break}}for(h=-1;++h<e.length;)"attentionSequence"===e[h][1].type&&(e[h][1].type="data");return e},tokenize:function(e,t){let n;let i=this.parser.constructs.attentionMarkers.null,r=this.previous,o=tg(r);return function(s){return n=s,e.enter("attentionSequence"),function s(a){if(a===n)return e.consume(a),s;let l=e.exit("attentionSequence"),c=tg(a),h=!c||2===c&&o||i.includes(a),u=!o||2===o&&c||i.includes(r);return l._open=!!(42===n?h:h&&(o||!u)),l._close=!!(42===n?u:u&&(c||!h)),t(a)}(s)}}};function tb(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}let ty={name:"labelStartLink",resolveAll:tu.resolveAll,tokenize:function(e,t,n){let i=this;return function(t){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(t),e.exit("labelMarker"),e.exit("labelLink"),r};function r(e){return 94===e&&"_hiddenFootnoteSupport"in i.parser.constructs?n(e):t(e)}}},tx={42:eQ,43:eQ,45:eQ,48:eQ,49:eQ,50:eQ,51:eQ,52:eQ,53:eQ,54:eQ,55:eQ,56:eQ,57:eQ,62:eK},tw={91:{name:"definition",tokenize:function(e,t,n){let i;let r=this;return function(t){return e.enter("definition"),e1.call(r,e,o,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(t)};function o(t){return(i=e4(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),58===t)?(e.enter("definitionMarker"),e.consume(t),e.exit("definitionMarker"),s):n(t)}function s(t){return eA(t)?e8(e,a)(t):a(t)}function a(t){return e0(e,l,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(t)}function l(t){return e.attempt(e5,c,c)(t)}function c(t){return eO(t)?e$(e,h,"whitespace")(t):h(t)}function h(o){return null===o||eE(o)?(e.exit("definition"),r.parser.defined.push(i),t(o)):n(o)}}}},tk={[-2]:e2,[-1]:e2,32:e2},t_={35:{name:"headingAtx",resolve:function(e,t){let n,i,r=e.length-2,o=3;return"whitespace"===e[3][1].type&&(o+=2),r-2>o&&"whitespace"===e[r][1].type&&(r-=2),"atxHeadingSequence"===e[r][1].type&&(o===r-1||r-4>o&&"whitespace"===e[r-2][1].type)&&(r-=o+1===r?2:4),r>o&&(n={type:"atxHeadingText",start:e[o][1].start,end:e[r][1].end},i={type:"chunkText",start:e[o][1].start,end:e[r][1].end,contentType:"text"},eg(e,o,r-o+1,[["enter",n,t],["enter",i,t],["exit",i,t],["exit",n,t]])),e},tokenize:function(e,t,n){let i=0;return function(r){return e.enter("atxHeading"),e.enter("atxHeadingSequence"),function r(o){return 35===o&&i++<6?(e.consume(o),r):null===o||eA(o)?(e.exit("atxHeadingSequence"),function n(i){return 35===i?(e.enter("atxHeadingSequence"),function t(i){return 35===i?(e.consume(i),t):(e.exit("atxHeadingSequence"),n(i))}(i)):null===i||eE(i)?(e.exit("atxHeading"),t(i)):eO(i)?e$(e,n,"whitespace")(i):(e.enter("atxHeadingText"),function t(i){return null===i||35===i||eA(i)?(e.exit("atxHeadingText"),n(i)):(e.consume(i),t)}(i))}(o)):n(o)}(r)}}},42:eY,45:[e6,eY],60:{concrete:!0,name:"htmlFlow",resolveTo:function(e){let t=e.length;for(;t--&&("enter"!==e[t][0]||"htmlFlow"!==e[t][1].type););return t>1&&"linePrefix"===e[t-2][1].type&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e},tokenize:function(e,t,n){let i,r,o,s,a;let l=this;return function(t){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(t),c};function c(s){return 33===s?(e.consume(s),h):47===s?(e.consume(s),r=!0,f):63===s?(e.consume(s),i=3,l.interrupt?t:j):ek(s)?(e.consume(s),o=String.fromCharCode(s),p):n(s)}function h(r){return 45===r?(e.consume(r),i=2,u):91===r?(e.consume(r),i=5,s=0,d):ek(r)?(e.consume(r),i=4,l.interrupt?t:j):n(r)}function u(i){return 45===i?(e.consume(i),l.interrupt?t:j):n(i)}function d(i){let r="CDATA[";return i===r.charCodeAt(s++)?(e.consume(i),s===r.length)?l.interrupt?t:z:d:n(i)}function f(t){return ek(t)?(e.consume(t),o=String.fromCharCode(t),p):n(t)}function p(s){if(null===s||47===s||62===s||eA(s)){let a=47===s,c=o.toLowerCase();return!a&&!r&&te.includes(c)?(i=1,l.interrupt?t(s):z(s)):e9.includes(o.toLowerCase())?(i=6,a)?(e.consume(s),m):l.interrupt?t(s):z(s):(i=7,l.interrupt&&!l.parser.lazy[l.now().line]?n(s):r?function t(n){return eO(n)?(e.consume(n),t):k(n)}(s):g(s))}return 45===s||e_(s)?(e.consume(s),o+=String.fromCharCode(s),p):n(s)}function m(i){return 62===i?(e.consume(i),l.interrupt?t:z):n(i)}function g(t){return 47===t?(e.consume(t),k):58===t||95===t||ek(t)?(e.consume(t),v):eO(t)?(e.consume(t),g):k(t)}function v(t){return 45===t||46===t||58===t||95===t||e_(t)?(e.consume(t),v):b(t)}function b(t){return 61===t?(e.consume(t),y):eO(t)?(e.consume(t),b):g(t)}function y(t){return null===t||60===t||61===t||62===t||96===t?n(t):34===t||39===t?(e.consume(t),a=t,x):eO(t)?(e.consume(t),y):function t(n){return null===n||34===n||39===n||47===n||60===n||61===n||62===n||96===n||eA(n)?b(n):(e.consume(n),t)}(t)}function x(t){return t===a?(e.consume(t),a=null,w):null===t||eE(t)?n(t):(e.consume(t),x)}function w(e){return 47===e||62===e||eO(e)?g(e):n(e)}function k(t){return 62===t?(e.consume(t),_):n(t)}function _(t){return null===t||eE(t)?z(t):eO(t)?(e.consume(t),_):n(t)}function z(t){return 45===t&&2===i?(e.consume(t),T):60===t&&1===i?(e.consume(t),E):62===t&&4===i?(e.consume(t),P):63===t&&3===i?(e.consume(t),j):93===t&&5===i?(e.consume(t),O):eE(t)&&(6===i||7===i)?(e.exit("htmlFlowData"),e.check(tt,I,M)(t)):null===t||eE(t)?(e.exit("htmlFlowData"),M(t)):(e.consume(t),z)}function M(t){return e.check(tn,S,I)(t)}function S(t){return e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),C}function C(t){return null===t||eE(t)?M(t):(e.enter("htmlFlowData"),z(t))}function T(t){return 45===t?(e.consume(t),j):z(t)}function E(t){return 47===t?(e.consume(t),o="",A):z(t)}function A(t){if(62===t){let n=o.toLowerCase();return te.includes(n)?(e.consume(t),P):z(t)}return ek(t)&&o.length<8?(e.consume(t),o+=String.fromCharCode(t),A):z(t)}function O(t){return 93===t?(e.consume(t),j):z(t)}function j(t){return 62===t?(e.consume(t),P):45===t&&2===i?(e.consume(t),j):z(t)}function P(t){return null===t||eE(t)?(e.exit("htmlFlowData"),I(t)):(e.consume(t),P)}function I(n){return e.exit("htmlFlow"),t(n)}}},61:e6,95:eY,96:tr,126:tr},tz={38:ta,92:tl},tM={[-5]:tc,[-4]:tc,[-3]:tc,33:tm,38:ta,42:tv,60:[{name:"autolink",tokenize:function(e,t,n){let i=0;return function(t){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(t),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),r};function r(t){return ek(t)?(e.consume(t),o):64===t?n(t):a(t)}function o(t){return 43===t||45===t||46===t||e_(t)?(i=1,function t(n){return 58===n?(e.consume(n),i=0,s):(43===n||45===n||46===n||e_(n))&&i++<32?(e.consume(n),t):(i=0,a(n))}(t)):a(t)}function s(i){return 62===i?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(i),e.exit("autolinkMarker"),e.exit("autolink"),t):null===i||32===i||60===i||eM(i)?n(i):(e.consume(i),s)}function a(t){return 64===t?(e.consume(t),l):ez(t)?(e.consume(t),a):n(t)}function l(r){return e_(r)?function r(o){return 46===o?(e.consume(o),i=0,l):62===o?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(o),e.exit("autolinkMarker"),e.exit("autolink"),t):function t(o){if((45===o||e_(o))&&i++<63){let n=45===o?t:r;return e.consume(o),n}return n(o)}(o)}(r):n(r)}}},{name:"htmlText",tokenize:function(e,t,n){let i,r,o;let s=this;return function(t){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(t),a};function a(t){return 33===t?(e.consume(t),l):47===t?(e.consume(t),x):63===t?(e.consume(t),b):ek(t)?(e.consume(t),k):n(t)}function l(t){return 45===t?(e.consume(t),c):91===t?(e.consume(t),r=0,f):ek(t)?(e.consume(t),v):n(t)}function c(t){return 45===t?(e.consume(t),d):n(t)}function h(t){return null===t?n(t):45===t?(e.consume(t),u):eE(t)?(o=h,A(t)):(e.consume(t),h)}function u(t){return 45===t?(e.consume(t),d):h(t)}function d(e){return 62===e?E(e):45===e?u(e):h(e)}function f(t){let i="CDATA[";return t===i.charCodeAt(r++)?(e.consume(t),r===i.length?p:f):n(t)}function p(t){return null===t?n(t):93===t?(e.consume(t),m):eE(t)?(o=p,A(t)):(e.consume(t),p)}function m(t){return 93===t?(e.consume(t),g):p(t)}function g(t){return 62===t?E(t):93===t?(e.consume(t),g):p(t)}function v(t){return null===t||62===t?E(t):eE(t)?(o=v,A(t)):(e.consume(t),v)}function b(t){return null===t?n(t):63===t?(e.consume(t),y):eE(t)?(o=b,A(t)):(e.consume(t),b)}function y(e){return 62===e?E(e):b(e)}function x(t){return ek(t)?(e.consume(t),w):n(t)}function w(t){return 45===t||e_(t)?(e.consume(t),w):function t(n){return eE(n)?(o=t,A(n)):eO(n)?(e.consume(n),t):E(n)}(t)}function k(t){return 45===t||e_(t)?(e.consume(t),k):47===t||62===t||eA(t)?_(t):n(t)}function _(t){return 47===t?(e.consume(t),E):58===t||95===t||ek(t)?(e.consume(t),z):eE(t)?(o=_,A(t)):eO(t)?(e.consume(t),_):E(t)}function z(t){return 45===t||46===t||58===t||95===t||e_(t)?(e.consume(t),z):function t(n){return 61===n?(e.consume(n),M):eE(n)?(o=t,A(n)):eO(n)?(e.consume(n),t):_(n)}(t)}function M(t){return null===t||60===t||61===t||62===t||96===t?n(t):34===t||39===t?(e.consume(t),i=t,S):eE(t)?(o=M,A(t)):eO(t)?(e.consume(t),M):(e.consume(t),C)}function S(t){return t===i?(e.consume(t),i=void 0,T):null===t?n(t):eE(t)?(o=S,A(t)):(e.consume(t),S)}function C(t){return null===t||34===t||39===t||60===t||61===t||96===t?n(t):47===t||62===t||eA(t)?_(t):(e.consume(t),C)}function T(e){return 47===e||62===e||eA(e)?_(e):n(e)}function E(i){return 62===i?(e.consume(i),e.exit("htmlTextData"),e.exit("htmlText"),t):n(i)}function A(t){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(t),e.exit("lineEnding"),O}function O(t){return eO(t)?e$(e,j,"linePrefix",s.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(t):j(t)}function j(t){return e.enter("htmlTextData"),o(t)}}}],91:ty,92:[{name:"hardBreakEscape",tokenize:function(e,t,n){return function(t){return e.enter("hardBreakEscape"),e.consume(t),i};function i(i){return eE(i)?(e.exit("hardBreakEscape"),t(i)):n(i)}}},tl],93:tu,95:tv,96:{name:"codeText",previous:function(e){return 96!==e||"characterEscape"===this.events[this.events.length-1][1].type},resolve:function(e){let t,n,i=e.length-4,r=3;if(("lineEnding"===e[3][1].type||"space"===e[r][1].type)&&("lineEnding"===e[i][1].type||"space"===e[i][1].type)){for(t=r;++t<i;)if("codeTextData"===e[t][1].type){e[r][1].type="codeTextPadding",e[i][1].type="codeTextPadding",r+=2,i-=2;break}}for(t=r-1,i++;++t<=i;)void 0===n?t!==i&&"lineEnding"!==e[t][1].type&&(n=t):(t===i||"lineEnding"===e[t][1].type)&&(e[n][1].type="codeTextData",t!==n+2&&(e[n][1].end=e[t-1][1].end,e.splice(n+2,t-n-2),i-=t-n-2,t=n+2),n=void 0);return e},tokenize:function(e,t,n){let i,r,o=0;return function(t){return e.enter("codeText"),e.enter("codeTextSequence"),function t(n){return 96===n?(e.consume(n),o++,t):(e.exit("codeTextSequence"),s(n))}(t)};function s(l){return null===l?n(l):32===l?(e.enter("space"),e.consume(l),e.exit("space"),s):96===l?(r=e.enter("codeTextSequence"),i=0,function n(s){return 96===s?(e.consume(s),i++,n):i===o?(e.exit("codeTextSequence"),e.exit("codeText"),t(s)):(r.type="codeTextData",a(s))}(l)):eE(l)?(e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),s):(e.enter("codeTextData"),a(l))}function a(t){return null===t||32===t||96===t||eE(t)?(e.exit("codeTextData"),s(t)):(e.consume(t),a)}}}},tS={null:[tv,eF]},tC={null:[42,95]},tT={null:[]},tE=/[\0\t\n\r]/g;function tA(e,t){let n=Number.parseInt(e,t);return n<9||11===n||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(65535&n)==65535||(65535&n)==65534||n>1114111?"�":String.fromCodePoint(n)}let tO=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function tj(e,t,n){if(t)return t;if(35===n.charCodeAt(0)){let e=n.charCodeAt(1),t=120===e||88===e;return tA(n.slice(t?2:1),t?16:10)}return ts(n)||e}let tP={}.hasOwnProperty;function tI(e){return{line:e.line,column:e.column,offset:e.offset}}function t$(e,t){if(e)throw Error("Cannot close `"+e.type+"` ("+J({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+J({start:t.start,end:t.end})+") is open");throw Error("Cannot close document, a token (`"+t.type+"`, "+J({start:t.start,end:t.end})+") is still open")}function tN(e){let t=this;t.parser=function(n){var i,o;let s,a,l,c;return"object"==typeof(i={...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})&&(o=i,i=void 0),(function(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:i(v),autolinkProtocol:c,autolinkEmail:c,atxHeading:i(p),blockQuote:i(function(){return{type:"blockquote",children:[]}}),characterEscape:c,characterReference:c,codeFenced:i(f),codeFencedFenceInfo:r,codeFencedFenceMeta:r,codeIndented:i(f,r),codeText:i(function(){return{type:"inlineCode",value:""}},r),codeTextData:c,data:c,codeFlowValue:c,definition:i(function(){return{type:"definition",identifier:"",label:null,title:null,url:""}}),definitionDestinationString:r,definitionLabelString:r,definitionTitleString:r,emphasis:i(function(){return{type:"emphasis",children:[]}}),hardBreakEscape:i(m),hardBreakTrailing:i(m),htmlFlow:i(g,r),htmlFlowData:c,htmlText:i(g,r),htmlTextData:c,image:i(function(){return{type:"image",title:null,url:"",alt:null}}),label:r,link:i(v),listItem:i(function(e){return{type:"listItem",spread:e._spread,checked:null,children:[]}}),listItemValue:function(e){this.data.expectingFirstListItemValue&&(this.stack[this.stack.length-2].start=Number.parseInt(this.sliceSerialize(e),10),this.data.expectingFirstListItemValue=void 0)},listOrdered:i(b,function(){this.data.expectingFirstListItemValue=!0}),listUnordered:i(b),paragraph:i(function(){return{type:"paragraph",children:[]}}),reference:function(){this.data.referenceType="collapsed"},referenceString:r,resourceDestinationString:r,resourceTitleString:r,setextHeading:i(p),strong:i(function(){return{type:"strong",children:[]}}),thematicBreak:i(function(){return{type:"thematicBreak"}})},exit:{atxHeading:s(),atxHeadingSequence:function(e){let t=this.stack[this.stack.length-1];if(!t.depth){let n=this.sliceSerialize(e).length;t.depth=n}},autolink:s(),autolinkEmail:function(e){h.call(this,e),this.stack[this.stack.length-1].url="mailto:"+this.sliceSerialize(e)},autolinkProtocol:function(e){h.call(this,e),this.stack[this.stack.length-1].url=this.sliceSerialize(e)},blockQuote:s(),characterEscapeValue:h,characterReferenceMarkerHexadecimal:d,characterReferenceMarkerNumeric:d,characterReferenceValue:function(e){let t;let n=this.sliceSerialize(e),i=this.data.characterReferenceType;i?(t=tA(n,"characterReferenceMarkerNumeric"===i?10:16),this.data.characterReferenceType=void 0):t=ts(n);let r=this.stack[this.stack.length-1];r.value+=t},characterReference:function(e){this.stack.pop().position.end=tI(e.end)},codeFenced:s(function(){let e=this.resume();this.stack[this.stack.length-1].value=e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}),codeFencedFence:function(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)},codeFencedFenceInfo:function(){let e=this.resume();this.stack[this.stack.length-1].lang=e},codeFencedFenceMeta:function(){let e=this.resume();this.stack[this.stack.length-1].meta=e},codeFlowValue:h,codeIndented:s(function(){let e=this.resume();this.stack[this.stack.length-1].value=e.replace(/(\r?\n|\r)$/g,"")}),codeText:s(function(){let e=this.resume();this.stack[this.stack.length-1].value=e}),codeTextData:h,data:h,definition:s(),definitionDestinationString:function(){let e=this.resume();this.stack[this.stack.length-1].url=e},definitionLabelString:function(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=e4(this.sliceSerialize(e)).toLowerCase()},definitionTitleString:function(){let e=this.resume();this.stack[this.stack.length-1].title=e},emphasis:s(),hardBreakEscape:s(u),hardBreakTrailing:s(u),htmlFlow:s(function(){let e=this.resume();this.stack[this.stack.length-1].value=e}),htmlFlowData:h,htmlText:s(function(){let e=this.resume();this.stack[this.stack.length-1].value=e}),htmlTextData:h,image:s(function(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||"shortcut";e.type+="Reference",e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}),label:function(){let e=this.stack[this.stack.length-1],t=this.resume(),n=this.stack[this.stack.length-1];if(this.data.inReference=!0,"link"===n.type){let t=e.children;n.children=t}else n.alt=t},labelText:function(e){let t=this.sliceSerialize(e),n=this.stack[this.stack.length-2];n.label=t.replace(tO,tj),n.identifier=e4(t).toLowerCase()},lineEnding:function(e){let n=this.stack[this.stack.length-1];if(this.data.atHardBreak){n.children[n.children.length-1].position.end=tI(e.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(n.type)&&(c.call(this,e),h.call(this,e))},link:s(function(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||"shortcut";e.type+="Reference",e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:function(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=e4(this.sliceSerialize(e)).toLowerCase(),this.data.referenceType="full"},resourceDestinationString:function(){let e=this.resume();this.stack[this.stack.length-1].url=e},resourceTitleString:function(){let e=this.resume();this.stack[this.stack.length-1].title=e},resource:function(){this.data.inReference=void 0},setextHeading:s(function(){this.data.setextHeadingSlurpLineEnding=void 0}),setextHeadingLineSequence:function(e){this.stack[this.stack.length-1].depth=61===this.sliceSerialize(e).codePointAt(0)?1:2},setextHeadingText:function(){this.data.setextHeadingSlurpLineEnding=!0},strong:s(),thematicBreak:s()}};(function e(t,n){let i=-1;for(;++i<n.length;){let r=n[i];Array.isArray(r)?e(t,r):function(e,t){let n;for(n in t)if(tP.call(t,n))switch(n){case"canContainEols":{let i=t[n];i&&e[n].push(...i);break}case"transforms":{let i=t[n];i&&e[n].push(...i);break}case"enter":case"exit":{let i=t[n];i&&Object.assign(e[n],i)}}}(t,r)}})(t,(e||{}).mdastExtensions||[]);let n={};return function(e){let i={type:"root",children:[]},s={stack:[i],tokenStack:[],config:t,enter:o,exit:a,buffer:r,resume:l,data:n},c=[],h=-1;for(;++h<e.length;)("listOrdered"===e[h][1].type||"listUnordered"===e[h][1].type)&&("enter"===e[h][0]?c.push(h):h=function(e,t,n){let i,r,o,s,a=t-1,l=-1,c=!1;for(;++a<=n;){let t=e[a];switch(t[1].type){case"listUnordered":case"listOrdered":case"blockQuote":"enter"===t[0]?l++:l--,s=void 0;break;case"lineEndingBlank":"enter"===t[0]&&(!i||s||l||o||(o=a),s=void 0);break;case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:s=void 0}if(!l&&"enter"===t[0]&&"listItemPrefix"===t[1].type||-1===l&&"exit"===t[0]&&("listUnordered"===t[1].type||"listOrdered"===t[1].type)){if(i){let s=a;for(r=void 0;s--;){let t=e[s];if("lineEnding"===t[1].type||"lineEndingBlank"===t[1].type){if("exit"===t[0])continue;r&&(e[r][1].type="lineEndingBlank",c=!0),t[1].type="lineEnding",r=s}else if("linePrefix"===t[1].type||"blockQuotePrefix"===t[1].type||"blockQuotePrefixWhitespace"===t[1].type||"blockQuoteMarker"===t[1].type||"listItemIndent"===t[1].type);else break}o&&(!r||o<r)&&(i._spread=!0),i.end=Object.assign({},r?e[r][1].start:t[1].end),e.splice(r||a,0,["exit",i,t[2]]),a++,n++}if("listItemPrefix"===t[1].type){let r={type:"listItem",_spread:!1,start:Object.assign({},t[1].start),end:void 0};i=r,e.splice(a,0,["enter",r,t[2]]),a++,n++,o=void 0,s=!0}}}return e[t][1]._spread=c,n}(e,c.pop(),h));for(h=-1;++h<e.length;){let n=t[e[h][0]];tP.call(n,e[h][1].type)&&n[e[h][1].type].call(Object.assign({sliceSerialize:e[h][2].sliceSerialize},s),e[h][1])}if(s.tokenStack.length>0){let e=s.tokenStack[s.tokenStack.length-1];(e[1]||t$).call(s,void 0,e[0])}for(i.position={start:tI(e.length>0?e[0][1].start:{line:1,column:1,offset:0}),end:tI(e.length>0?e[e.length-2][1].end:{line:1,column:1,offset:0})},h=-1;++h<t.transforms.length;)i=t.transforms[h](i)||i;return i};function i(e,t){return function(n){o.call(this,e(n),n),t&&t.call(this,n)}}function r(){this.stack.push({type:"fragment",children:[]})}function o(e,t,n){this.stack[this.stack.length-1].children.push(e),this.stack.push(e),this.tokenStack.push([t,n||void 0]),e.position={start:tI(t.start),end:void 0}}function s(e){return function(t){e&&e.call(this,t),a.call(this,t)}}function a(e,t){let n=this.stack.pop(),i=this.tokenStack.pop();if(i)i[0].type!==e.type&&(t?t.call(this,e,i[0]):(i[1]||t$).call(this,e,i[0]));else throw Error("Cannot close `"+e.type+"` ("+J({start:e.start,end:e.end})+"): it’s not open");n.position.end=tI(e.end)}function l(){return ep(this.stack.pop(),"boolean"!=typeof ef.includeImageAlt||ef.includeImageAlt,"boolean"!=typeof ef.includeHtml||ef.includeHtml)}function c(e){let t=this.stack[this.stack.length-1].children,n=t[t.length-1];n&&"text"===n.type||((n={type:"text",value:""}).position={start:tI(e.start),end:void 0},t.push(n)),this.stack.push(n)}function h(e){let t=this.stack.pop();t.value+=this.sliceSerialize(e),t.position.end=tI(e.end)}function u(){this.data.atHardBreak=!0}function d(e){this.data.characterReferenceType=e.type}function f(){return{type:"code",lang:null,meta:null,value:""}}function p(){return{type:"heading",depth:0,children:[]}}function m(){return{type:"break"}}function g(){return{type:"html",value:""}}function v(){return{type:"link",title:null,url:"",children:[]}}function b(e){return{type:"list",ordered:"listOrdered"===e.type,start:null,spread:e._spread,children:[]}}})(o)(function(e){for(;!ex(e););return e}((function(e){let t={constructs:function(e){let t={},n=-1;for(;++n<e.length;)(function(e,t){let n;for(n in t){let i;let r=(ew.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n];if(o)for(i in o){ew.call(r,i)||(r[i]=[]);let e=o[i];(function(e,t){let n=-1,i=[];for(;++n<t.length;)("after"===t[n].add?e:i).push(t[n]);eg(e,0,0,i)})(r[i],Array.isArray(e)?e:e?[e]:[])}}})(t,e[n]);return t}([r,...(e||{}).extensions||[]]),content:n(eN),defined:[],document:n(eL),flow:n(eV),lazy:{},string:n(eU),text:n(eW)};return t;function n(e){return function(n){return function(e,t,n){let i={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},r={},o=[],s=[],a=[],l={attempt:p(function(e,t){m(e,t.from)}),check:p(f),consume:function(e){eE(e)?(i.line++,i.column=1,i.offset+=-3===e?2:1,g()):-1!==e&&(i.column++,i.offset++),i._bufferIndex<0?i._index++:(i._bufferIndex++,i._bufferIndex===s[i._index].length&&(i._bufferIndex=-1,i._index++)),c.previous=e},enter:function(e,t){let n=t||{};return n.type=e,n.start=d(),c.events.push(["enter",n,c]),a.push(n),n},exit:function(e){let t=a.pop();return t.end=d(),c.events.push(["exit",t,c]),t},interrupt:p(f,{interrupt:!0})},c={code:null,containerState:{},defineSkip:function(e){r[e.line]=e.column,g()},events:[],now:d,parser:e,previous:null,sliceSerialize:function(e,t){return function(e,t){let n,i=-1,r=[];for(;++i<e.length;){let o;let s=e[i];if("string"==typeof s)o=s;else switch(s){case -5:o="\r";break;case -4:o="\n";break;case -3:o="\r\n";break;case -2:o=t?" ":"	";break;case -1:if(!t&&n)continue;o=" ";break;default:o=String.fromCharCode(s)}n=-2===s,r.push(o)}return r.join("")}(u(e),t)},sliceStream:u,write:function(e){return(s=ev(s,e),function(){let e;for(;i._index<s.length;){let n=s[i._index];if("string"==typeof n)for(e=i._index,i._bufferIndex<0&&(i._bufferIndex=0);i._index===e&&i._bufferIndex<n.length;){var t;t=n.charCodeAt(i._bufferIndex),h=h(t)}else h=h(n)}}(),null!==s[s.length-1])?[]:(m(t,0),c.events=th(o,c.events,c),c.events)}},h=t.tokenize.call(c,l);return t.resolveAll&&o.push(t),c;function u(e){return function(e,t){let n;let i=t.start._index,r=t.start._bufferIndex,o=t.end._index,s=t.end._bufferIndex;if(i===o)n=[e[i].slice(r,s)];else{if(n=e.slice(i,o),r>-1){let e=n[0];"string"==typeof e?n[0]=e.slice(r):n.shift()}s>0&&n.push(e[o].slice(0,s))}return n}(s,e)}function d(){let{_bufferIndex:e,_index:t,line:n,column:r,offset:o}=i;return{_bufferIndex:e,_index:t,line:n,column:r,offset:o}}function f(e,t){t.restore()}function p(e,t){return function(n,r,o){let s,h,u,f;return Array.isArray(n)?p(n):"tokenize"in n?p([n]):function(e){let t=null!==e&&n[e],i=null!==e&&n.null;return p([...Array.isArray(t)?t:t?[t]:[],...Array.isArray(i)?i:i?[i]:[]])(e)};function p(e){return(s=e,h=0,0===e.length)?o:m(e[h])}function m(e){return function(n){return(f=function(){let e=d(),t=c.previous,n=c.currentConstruct,r=c.events.length,o=Array.from(a);return{from:r,restore:function(){i=e,c.previous=t,c.currentConstruct=n,c.events.length=r,a=o,g()}}}(),u=e,e.partial||(c.currentConstruct=e),e.name&&c.parser.constructs.disable.null.includes(e.name))?b(n):e.tokenize.call(t?Object.assign(Object.create(c),t):c,l,v,b)(n)}}function v(t){return e(u,f),r}function b(e){return(f.restore(),++h<s.length)?m(s[h]):o}}}function m(e,t){e.resolveAll&&!o.includes(e)&&o.push(e),e.resolve&&eg(c.events,t,c.events.length-t,e.resolve(c.events.slice(t),c)),e.resolveTo&&(c.events=e.resolveTo(c.events,c))}function g(){i.line in r&&i.column<2&&(i.column=r[i.line],i.offset+=r[i.line]-1)}}(t,e,n)}}})(o).document().write((a=1,l="",c=!0,function(e,t,n){let i,r,o,h,u;let d=[];for(e=l+("string"==typeof e?e.toString():new TextDecoder(t||void 0).decode(e)),o=0,l="",c&&(65279===e.charCodeAt(0)&&o++,c=void 0);o<e.length;){if(tE.lastIndex=o,h=(i=tE.exec(e))&&void 0!==i.index?i.index:e.length,u=e.charCodeAt(h),!i){l=e.slice(o);break}if(10===u&&o===h&&s)d.push(-3),s=void 0;else switch(s&&(d.push(-5),s=void 0),o<h&&(d.push(e.slice(o,h)),a+=h-o),u){case 0:d.push(65533),a++;break;case 9:for(r=4*Math.ceil(a/4),d.push(-2);a++<r;)d.push(-1);break;case 10:d.push(-4),a=1;break;default:s=!0,a=1}o=h+1}return n&&(s&&d.push(-5),l&&d.push(l),d.push(null)),d})(n,i,!0))))}}let tL="object"==typeof self?self:globalThis,tD=(e,t)=>{switch(e){case"Function":case"SharedWorker":case"Worker":case"eval":case"setInterval":case"setTimeout":throw TypeError("unable to deserialize "+e)}return new tL[e](t)},tH=(e,t)=>{let n=(t,n)=>(e.set(n,t),t),i=r=>{if(e.has(r))return e.get(r);let[o,s]=t[r];switch(o){case 0:case -1:return n(s,r);case 1:{let e=n([],r);for(let t of s)e.push(i(t));return e}case 2:{let e=n({},r);for(let[t,n]of s)e[i(t)]=i(n);return e}case 3:return n(new Date(s),r);case 4:{let{source:e,flags:t}=s;return n(new RegExp(e,t),r)}case 5:{let e=n(new Map,r);for(let[t,n]of s)e.set(i(t),i(n));return e}case 6:{let e=n(new Set,r);for(let t of s)e.add(i(t));return e}case 7:{let{name:e,message:t}=s;return n("function"==typeof tL[e]?tD(e,t):Error(t),r)}case 8:return n(BigInt(s),r);case"BigInt":return n(Object(BigInt(s)),r);case"ArrayBuffer":return n(new Uint8Array(s).buffer,s);case"DataView":{let{buffer:e}=new Uint8Array(s);return n(new DataView(e),s)}}return n(tD(o,s),r)};return i},tR=e=>tH(new Map,e)(0),{toString:tB}={},{keys:tV}=Object,tF=e=>{let t=typeof e;if("object"!==t||!e)return[0,t];let n=tB.call(e).slice(8,-1);switch(n){case"Array":return[1,""];case"Object":return[2,""];case"Date":return[3,""];case"RegExp":return[4,""];case"Map":return[5,""];case"Set":return[6,""];case"DataView":return[1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},tU=([e,t])=>0===e&&("function"===t||"symbol"===t),tW=(e,t,n,i)=>{let r=(e,t)=>{let r=i.push(e)-1;return n.set(t,r),r},o=i=>{if(n.has(i))return n.get(i);let[s,a]=tF(i);switch(s){case 0:{let t=i;switch(a){case"bigint":s=8,t=i.toString();break;case"function":case"symbol":if(e)throw TypeError("unable to serialize "+a);t=null;break;case"undefined":return r([-1],i)}return r([s,t],i)}case 1:{if(a){let e=i;return"DataView"===a?e=new Uint8Array(i.buffer):"ArrayBuffer"===a&&(e=new Uint8Array(i)),r([a,[...e]],i)}let e=[],t=r([s,e],i);for(let t of i)e.push(o(t));return t}case 2:{if(a)switch(a){case"BigInt":return r([a,i.toString()],i);case"Boolean":case"Number":case"String":return r([a,i.valueOf()],i)}if(t&&"toJSON"in i)return o(i.toJSON());let n=[],l=r([s,n],i);for(let t of tV(i))(e||!tU(tF(i[t])))&&n.push([o(t),o(i[t])]);return l}case 3:return r([s,isNaN(i.getTime())?"":i.toISOString()],i);case 4:{let{source:e,flags:t}=i;return r([s,{source:e,flags:t}],i)}case 5:{let t=[],n=r([s,t],i);for(let[n,r]of i)(e||!(tU(tF(n))||tU(tF(r))))&&t.push([o(n),o(r)]);return n}case 6:{let t=[],n=r([s,t],i);for(let n of i)(e||!tU(tF(n)))&&t.push(o(n));return n}}let{message:l}=i;return r([s,{name:a,message:l}],i)};return o},tq=(e,{json:t,lossy:n}={})=>{let i=[];return tW(!(t||n),!!t,new Map,i)(e),i};var tJ="function"==typeof structuredClone?(e,t)=>t&&("json"in t||"lossy"in t)?tR(tq(e,t)):structuredClone(e):(e,t)=>tR(tq(e,t));function tZ(e){let t=[],n=-1,i=0,r=0;for(;++n<e.length;){let o=e.charCodeAt(n),s="";if(37===o&&e_(e.charCodeAt(n+1))&&e_(e.charCodeAt(n+2)))r=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(s=String.fromCharCode(o));else if(o>55295&&o<57344){let t=e.charCodeAt(n+1);o<56320&&t>56319&&t<57344?(s=String.fromCharCode(o,t),r=1):s="�"}else s=String.fromCharCode(o);s&&(t.push(e.slice(i,n),encodeURIComponent(s)),i=n+r+1,s=""),r&&(n+=r,r=0)}return t.join("")+e.slice(i)}function tY(e,t){let n=[{type:"text",value:"↩"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function tQ(e,t){return"Back to reference "+(e+1)+(t>1?"-"+t:"")}let tX=function(e){if(null==e)return tK;if("function"==typeof e)return tG(e);if("object"==typeof e)return Array.isArray(e)?function(e){let t=[],n=-1;for(;++n<e.length;)t[n]=tX(e[n]);return tG(function(...e){let n=-1;for(;++n<t.length;)if(t[n].apply(this,e))return!0;return!1})}(e):tG(function(t){let n;for(n in e)if(t[n]!==e[n])return!1;return!0});if("string"==typeof e)return tG(function(t){return t&&t.type===e});throw Error("Expected function, string, or object as test")};function tG(e){return function(t,n,i){var r;return!!(null!==(r=t)&&"object"==typeof r&&"type"in r&&e.call(this,t,"number"==typeof n?n:void 0,i||void 0))}}function tK(){return!0}let t0=[];function t1(e,t,n,i){let r,o,s;"function"==typeof t&&"function"!=typeof n?(o=void 0,s=t,r=n):(o=t,s=n,r=i),function(e,t,n,i){let r;"function"==typeof t&&"function"!=typeof n?(i=n,n=t):r=t;let o=tX(r),s=i?-1:1;(function e(r,a,l){let c=r&&"object"==typeof r?r:{};if("string"==typeof c.type){let e="string"==typeof c.tagName?c.tagName:"string"==typeof c.name?c.name:void 0;Object.defineProperty(h,"name",{value:"node ("+r.type+(e?"<"+e+">":"")+")"})}return h;function h(){var c;let h,u,d,f=t0;if((!t||o(r,a,l[l.length-1]||void 0))&&!1===(f=Array.isArray(c=n(r,l))?c:"number"==typeof c?[!0,c]:null==c?t0:[c])[0])return f;if("children"in r&&r.children&&r.children&&"skip"!==f[0])for(u=(i?r.children.length:-1)+s,d=l.concat(r);u>-1&&u<r.children.length;){if(!1===(h=e(r.children[u],u,d)())[0])return h;u="number"==typeof h[1]?h[1]:u+s}return f}})(e,void 0,[])()}(e,o,function(e,t){let n=t[t.length-1],i=n?n.children.indexOf(e):void 0;return s(e,i,n)},r)}function t3(e,t){let n=t.referenceType,i="]";if("collapsed"===n?i+="[]":"full"===n&&(i+="["+(t.label||t.identifier)+"]"),"imageReference"===t.type)return[{type:"text",value:"!["+t.alt+i}];let r=e.all(t),o=r[0];o&&"text"===o.type?o.value="["+o.value:r.unshift({type:"text",value:"["});let s=r[r.length-1];return s&&"text"===s.type?s.value+=i:r.push({type:"text",value:i}),r}function t8(e){let t=e.spread;return null==t?e.children.length>1:t}function t4(e,t,n){let i=0,r=e.length;if(t){let t=e.codePointAt(i);for(;9===t||32===t;)i++,t=e.codePointAt(i)}if(n){let t=e.codePointAt(r-1);for(;9===t||32===t;)r--,t=e.codePointAt(r-1)}return r>i?e.slice(i,r):""}let t5={blockquote:function(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,n),e.applyData(t,n)},break:function(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:"\n"}]},code:function(e,t){let n=t.value?t.value+"\n":"",i={},r=t.lang?t.lang.split(/\s+/):[];r.length>0&&(i.className=["language-"+r[0]]);let o={type:"element",tagName:"code",properties:i,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o={type:"element",tagName:"pre",properties:{},children:[o=e.applyData(t,o)]},e.patch(t,o),o},delete:function(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},emphasis:function(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},footnoteReference:function(e,t){let n;let i="string"==typeof e.options.clobberPrefix?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),o=tZ(r.toLowerCase()),s=e.footnoteOrder.indexOf(r),a=e.footnoteCounts.get(r);void 0===a?(a=0,e.footnoteOrder.push(r),n=e.footnoteOrder.length):n=s+1,a+=1,e.footnoteCounts.set(r,a);let l={type:"element",tagName:"a",properties:{href:"#"+i+"fn-"+o,id:i+"fnref-"+o+(a>1?"-"+a:""),dataFootnoteRef:!0,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(n)}]};e.patch(t,l);let c={type:"element",tagName:"sup",properties:{},children:[l]};return e.patch(t,c),e.applyData(t,c)},heading:function(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},html:function(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}},imageReference:function(e,t){let n=String(t.identifier).toUpperCase(),i=e.definitionById.get(n);if(!i)return t3(e,t);let r={src:tZ(i.url||""),alt:t.alt};null!==i.title&&void 0!==i.title&&(r.title=i.title);let o={type:"element",tagName:"img",properties:r,children:[]};return e.patch(t,o),e.applyData(t,o)},image:function(e,t){let n={src:tZ(t.url)};null!==t.alt&&void 0!==t.alt&&(n.alt=t.alt),null!==t.title&&void 0!==t.title&&(n.title=t.title);let i={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,i),e.applyData(t,i)},inlineCode:function(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let i={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,i),e.applyData(t,i)},linkReference:function(e,t){let n=String(t.identifier).toUpperCase(),i=e.definitionById.get(n);if(!i)return t3(e,t);let r={href:tZ(i.url||"")};null!==i.title&&void 0!==i.title&&(r.title=i.title);let o={type:"element",tagName:"a",properties:r,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)},link:function(e,t){let n={href:tZ(t.url)};null!==t.title&&void 0!==t.title&&(n.title=t.title);let i={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,i),e.applyData(t,i)},listItem:function(e,t,n){let i=e.all(t),r=n?function(e){let t=!1;if("list"===e.type){t=e.spread||!1;let n=e.children,i=-1;for(;!t&&++i<n.length;)t=t8(n[i])}return t}(n):t8(t),o={},s=[];if("boolean"==typeof t.checked){let e;let n=i[0];n&&"element"===n.type&&"p"===n.tagName?e=n:(e={type:"element",tagName:"p",properties:{},children:[]},i.unshift(e)),e.children.length>0&&e.children.unshift({type:"text",value:" "}),e.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:!0},children:[]}),o.className=["task-list-item"]}let a=-1;for(;++a<i.length;){let e=i[a];(r||0!==a||"element"!==e.type||"p"!==e.tagName)&&s.push({type:"text",value:"\n"}),"element"!==e.type||"p"!==e.tagName||r?s.push(e):s.push(...e.children)}let l=i[i.length-1];l&&(r||"element"!==l.type||"p"!==l.tagName)&&s.push({type:"text",value:"\n"});let c={type:"element",tagName:"li",properties:o,children:s};return e.patch(t,c),e.applyData(t,c)},list:function(e,t){let n={},i=e.all(t),r=-1;for("number"==typeof t.start&&1!==t.start&&(n.start=t.start);++r<i.length;){let e=i[r];if("element"===e.type&&"li"===e.tagName&&e.properties&&Array.isArray(e.properties.className)&&e.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(i,!0)};return e.patch(t,o),e.applyData(t,o)},paragraph:function(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},root:function(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)},strong:function(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},table:function(e,t){let n=e.all(t),i=n.shift(),r=[];if(i){let n={type:"element",tagName:"thead",properties:{},children:e.wrap([i],!0)};e.patch(t.children[0],n),r.push(n)}if(n.length>0){let i={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,!0)},o=W(t.children[1]),s=U(t.children[t.children.length-1]);o&&s&&(i.position={start:o,end:s}),r.push(i)}let o={type:"element",tagName:"table",properties:{},children:e.wrap(r,!0)};return e.patch(t,o),e.applyData(t,o)},tableCell:function(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},tableRow:function(e,t,n){let i=n?n.children:void 0,r=0===(i?i.indexOf(t):1)?"th":"td",o=n&&"table"===n.type?n.align:void 0,s=o?o.length:t.children.length,a=-1,l=[];for(;++a<s;){let n=t.children[a],i={},s=o?o[a]:void 0;s&&(i.align=s);let c={type:"element",tagName:r,properties:i,children:[]};n&&(c.children=e.all(n),e.patch(n,c),c=e.applyData(n,c)),l.push(c)}let c={type:"element",tagName:"tr",properties:{},children:e.wrap(l,!0)};return e.patch(t,c),e.applyData(t,c)},text:function(e,t){let n={type:"text",value:function(e){let t=String(e),n=/\r?\n|\r/g,i=n.exec(t),r=0,o=[];for(;i;)o.push(t4(t.slice(r,i.index),r>0,!0),i[0]),r=i.index+i[0].length,i=n.exec(t);return o.push(t4(t.slice(r),r>0,!1)),o.join("")}(String(t.value))};return e.patch(t,n),e.applyData(t,n)},thematicBreak:function(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)},toml:t2,yaml:t2,definition:t2,footnoteDefinition:t2};function t2(){}let t7={}.hasOwnProperty,t6={};function t9(e,t){e.position&&(t.position=function(e){let t=W(e),n=U(e);if(t&&n)return{start:t,end:n}}(e))}function ne(e,t){let n=t;if(e&&e.data){let t=e.data.hName,i=e.data.hChildren,r=e.data.hProperties;"string"==typeof t&&("element"===n.type?n.tagName=t:n={type:"element",tagName:t,properties:{},children:"children"in n?n.children:[n]}),"element"===n.type&&r&&Object.assign(n.properties,tJ(r)),"children"in n&&n.children&&null!=i&&(n.children=i)}return n}function nt(e,t){let n=[],i=-1;for(t&&n.push({type:"text",value:"\n"});++i<e.length;)i&&n.push({type:"text",value:"\n"}),n.push(e[i]);return t&&e.length>0&&n.push({type:"text",value:"\n"}),n}function nn(e){let t=0,n=e.charCodeAt(t);for(;9===n||32===n;)t++,n=e.charCodeAt(t);return e.slice(t)}function ni(e,t){let n=function(e,t){let n=t||t6,i=new Map,r=new Map,o={all:function(e){let t=[];if("children"in e){let n=e.children,i=-1;for(;++i<n.length;){let r=o.one(n[i],e);if(r){if(i&&"break"===n[i-1].type&&(Array.isArray(r)||"text"!==r.type||(r.value=nn(r.value)),!Array.isArray(r)&&"element"===r.type)){let e=r.children[0];e&&"text"===e.type&&(e.value=nn(e.value))}Array.isArray(r)?t.push(...r):t.push(r)}}}return t},applyData:ne,definitionById:i,footnoteById:r,footnoteCounts:new Map,footnoteOrder:[],handlers:{...t5,...n.handlers},one:function(e,t){let n=e.type,i=o.handlers[n];if(t7.call(o.handlers,n)&&i)return i(o,e,t);if(o.options.passThrough&&o.options.passThrough.includes(n)){if("children"in e){let{children:t,...n}=e,i=tJ(n);return i.children=o.all(e),i}return tJ(e)}return(o.options.unknownHandler||function(e,t){let n=t.data||{},i="value"in t&&!(t7.call(n,"hProperties")||t7.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,i),e.applyData(t,i)})(o,e,t)},options:n,patch:t9,wrap:nt};return t1(e,function(e){if("definition"===e.type||"footnoteDefinition"===e.type){let t="definition"===e.type?i:r,n=String(e.identifier).toUpperCase();t.has(n)||t.set(n,e)}}),o}(e,t),i=n.one(e,void 0),r=function(e){let t="string"==typeof e.options.clobberPrefix?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||tY,i=e.options.footnoteBackLabel||tQ,r=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",s=e.options.footnoteLabelProperties||{className:["sr-only"]},a=[],l=-1;for(;++l<e.footnoteOrder.length;){let r=e.footnoteById.get(e.footnoteOrder[l]);if(!r)continue;let o=e.all(r),s=String(r.identifier).toUpperCase(),c=tZ(s.toLowerCase()),h=0,u=[],d=e.footnoteCounts.get(s);for(;void 0!==d&&++h<=d;){u.length>0&&u.push({type:"text",value:" "});let e="string"==typeof n?n:n(l,h);"string"==typeof e&&(e={type:"text",value:e}),u.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+c+(h>1?"-"+h:""),dataFootnoteBackref:"",ariaLabel:"string"==typeof i?i:i(l,h),className:["data-footnote-backref"]},children:Array.isArray(e)?e:[e]})}let f=o[o.length-1];if(f&&"element"===f.type&&"p"===f.tagName){let e=f.children[f.children.length-1];e&&"text"===e.type?e.value+=" ":f.children.push({type:"text",value:" "}),f.children.push(...u)}else o.push(...u);let p={type:"element",tagName:"li",properties:{id:t+"fn-"+c},children:e.wrap(o,!0)};e.patch(r,p),a.push(p)}if(0!==a.length)return{type:"element",tagName:"section",properties:{dataFootnotes:!0,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...tJ(s),id:"footnote-label"},children:[{type:"text",value:r}]},{type:"text",value:"\n"},{type:"element",tagName:"ol",properties:{},children:e.wrap(a,!0)},{type:"text",value:"\n"}]}}(n),o=Array.isArray(i)?{type:"root",children:i}:i||{type:"root",children:[]};return r&&o.children.push({type:"text",value:"\n"},r),o}function nr(e,t){return e&&"run"in e?async function(n,i){let r=ni(n,{file:i,...t});await e.run(r,i)}:function(n,i){return ni(n,{file:i,...e||t})}}function no(e){if(e)throw e}var ns=n(27396);function na(e){if("object"!=typeof e||null===e)return!1;let t=Object.getPrototypeOf(e);return(null===t||t===Object.prototype||null===Object.getPrototypeOf(t))&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}let nl={basename:function(e,t){let n;if(void 0!==t&&"string"!=typeof t)throw TypeError('"ext" argument must be a string');nc(e);let i=0,r=-1,o=e.length;if(void 0===t||0===t.length||t.length>e.length){for(;o--;)if(47===e.codePointAt(o)){if(n){i=o+1;break}}else r<0&&(n=!0,r=o+1);return r<0?"":e.slice(i,r)}if(t===e)return"";let s=-1,a=t.length-1;for(;o--;)if(47===e.codePointAt(o)){if(n){i=o+1;break}}else s<0&&(n=!0,s=o+1),a>-1&&(e.codePointAt(o)===t.codePointAt(a--)?a<0&&(r=o):(a=-1,r=s));return i===r?r=s:r<0&&(r=e.length),e.slice(i,r)},dirname:function(e){let t;if(nc(e),0===e.length)return".";let n=-1,i=e.length;for(;--i;)if(47===e.codePointAt(i)){if(t){n=i;break}}else t||(t=!0);return n<0?47===e.codePointAt(0)?"/":".":1===n&&47===e.codePointAt(0)?"//":e.slice(0,n)},extname:function(e){let t;nc(e);let n=e.length,i=-1,r=0,o=-1,s=0;for(;n--;){let a=e.codePointAt(n);if(47===a){if(t){r=n+1;break}continue}i<0&&(t=!0,i=n+1),46===a?o<0?o=n:1!==s&&(s=1):o>-1&&(s=-1)}return o<0||i<0||0===s||1===s&&o===i-1&&o===r+1?"":e.slice(o,i)},join:function(...e){let t,n=-1;for(;++n<e.length;)nc(e[n]),e[n]&&(t=void 0===t?e[n]:t+"/"+e[n]);return void 0===t?".":function(e){nc(e);let t=47===e.codePointAt(0),n=function(e,t){let n,i,r="",o=0,s=-1,a=0,l=-1;for(;++l<=e.length;){if(l<e.length)n=e.codePointAt(l);else if(47===n)break;else n=47;if(47===n){if(s===l-1||1===a);else if(s!==l-1&&2===a){if(r.length<2||2!==o||46!==r.codePointAt(r.length-1)||46!==r.codePointAt(r.length-2)){if(r.length>2){if((i=r.lastIndexOf("/"))!==r.length-1){i<0?(r="",o=0):o=(r=r.slice(0,i)).length-1-r.lastIndexOf("/"),s=l,a=0;continue}}else if(r.length>0){r="",o=0,s=l,a=0;continue}}t&&(r=r.length>0?r+"/..":"..",o=2)}else r.length>0?r+="/"+e.slice(s+1,l):r=e.slice(s+1,l),o=l-s-1;s=l,a=0}else 46===n&&a>-1?a++:a=-1}return r}(e,!t);return 0!==n.length||t||(n="."),n.length>0&&47===e.codePointAt(e.length-1)&&(n+="/"),t?"/"+n:n}(t)},sep:"/"};function nc(e){if("string"!=typeof e)throw TypeError("Path must be a string. Received "+JSON.stringify(e))}let nh={cwd:function(){return"/"}};function nu(e){return!!(null!==e&&"object"==typeof e&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&void 0===e.auth)}let nd=["history","path","basename","stem","extname","dirname"];class nf{constructor(e){let t,n;t=e?nu(e)?{path:e}:"string"==typeof e||e&&"object"==typeof e&&"byteLength"in e&&"byteOffset"in e?{value:e}:e:{},this.cwd="cwd"in t?"":nh.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let i=-1;for(;++i<nd.length;){let e=nd[i];e in t&&void 0!==t[e]&&null!==t[e]&&(this[e]="history"===e?[...t[e]]:t[e])}for(n in t)nd.includes(n)||(this[n]=t[n])}get basename(){return"string"==typeof this.path?nl.basename(this.path):void 0}set basename(e){nm(e,"basename"),np(e,"basename"),this.path=nl.join(this.dirname||"",e)}get dirname(){return"string"==typeof this.path?nl.dirname(this.path):void 0}set dirname(e){ng(this.basename,"dirname"),this.path=nl.join(e||"",this.basename)}get extname(){return"string"==typeof this.path?nl.extname(this.path):void 0}set extname(e){if(np(e,"extname"),ng(this.dirname,"extname"),e){if(46!==e.codePointAt(0))throw Error("`extname` must start with `.`");if(e.includes(".",1))throw Error("`extname` cannot contain multiple dots")}this.path=nl.join(this.dirname,this.stem+(e||""))}get path(){return this.history[this.history.length-1]}set path(e){nu(e)&&(e=function(e){if("string"==typeof e)e=new URL(e);else if(!nu(e)){let t=TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if("file:"!==e.protocol){let e=TypeError("The URL must be of scheme file");throw e.code="ERR_INVALID_URL_SCHEME",e}return function(e){if(""!==e.hostname){let e=TypeError('File URL host must be "localhost" or empty on darwin');throw e.code="ERR_INVALID_FILE_URL_HOST",e}let t=e.pathname,n=-1;for(;++n<t.length;)if(37===t.codePointAt(n)&&50===t.codePointAt(n+1)){let e=t.codePointAt(n+2);if(70===e||102===e){let e=TypeError("File URL path must not include encoded / characters");throw e.code="ERR_INVALID_FILE_URL_PATH",e}}return decodeURIComponent(t)}(e)}(e)),nm(e,"path"),this.path!==e&&this.history.push(e)}get stem(){return"string"==typeof this.path?nl.basename(this.path,this.extname):void 0}set stem(e){nm(e,"stem"),np(e,"stem"),this.path=nl.join(this.dirname||"",e+(this.extname||""))}fail(e,t,n){let i=this.message(e,t,n);throw i.fatal=!0,i}info(e,t,n){let i=this.message(e,t,n);return i.fatal=void 0,i}message(e,t,n){let i=new X(e,t,n);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=!1,this.messages.push(i),i}toString(e){return void 0===this.value?"":"string"==typeof this.value?this.value:new TextDecoder(e||void 0).decode(this.value)}}function np(e,t){if(e&&e.includes(nl.sep))throw Error("`"+t+"` cannot be a path: did not expect `"+nl.sep+"`")}function nm(e,t){if(!e)throw Error("`"+t+"` cannot be empty")}function ng(e,t){if(!e)throw Error("Setting `"+t+"` requires `path` to be set too")}let nv=function(e){let t=this.constructor.prototype,n=t[e],i=function(){return n.apply(i,arguments)};return Object.setPrototypeOf(i,t),i},nb={}.hasOwnProperty;class ny extends nv{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=function(){let e=[],t={run:function(...t){let n=-1,i=t.pop();if("function"!=typeof i)throw TypeError("Expected function as last argument, not "+i);(function r(o,...s){let a=e[++n],l=-1;if(o){i(o);return}for(;++l<t.length;)(null===s[l]||void 0===s[l])&&(s[l]=t[l]);t=s,a?(function(e,t){let n;return function(...t){let o;let s=e.length>t.length;s&&t.push(i);try{o=e.apply(this,t)}catch(e){if(s&&n)throw e;return i(e)}s||(o&&o.then&&"function"==typeof o.then?o.then(r,i):o instanceof Error?i(o):r(o))};function i(e,...r){n||(n=!0,t(e,...r))}function r(e){i(null,e)}})(a,r)(...s):i(null,...s)})(null,...t)},use:function(n){if("function"!=typeof n)throw TypeError("Expected `middelware` to be a function, not "+n);return e.push(n),t}};return t}()}copy(){let e=new ny,t=-1;for(;++t<this.attachers.length;){let n=this.attachers[t];e.use(...n)}return e.data(ns(!0,{},this.namespace)),e}data(e,t){return"string"==typeof e?2==arguments.length?(n_("data",this.frozen),this.namespace[e]=t,this):nb.call(this.namespace,e)&&this.namespace[e]||void 0:e?(n_("data",this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;for(;++this.freezeIndex<this.attachers.length;){let[e,...t]=this.attachers[this.freezeIndex];if(!1===t[0])continue;!0===t[0]&&(t[0]=void 0);let n=e.call(this,...t);"function"==typeof n&&this.transformers.use(n)}return this.frozen=!0,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(e){this.freeze();let t=nS(e),n=this.parser||this.Parser;return nw("parse",n),n(String(t),t)}process(e,t){let n=this;return this.freeze(),nw("process",this.parser||this.Parser),nk("process",this.compiler||this.Compiler),t?i(void 0,t):new Promise(i);function i(i,r){let o=nS(e),s=n.parse(o);function a(e,n){e||!n?r(e):i?i(n):t(void 0,n)}n.run(s,o,function(e,t,i){if(e||!t||!i)return a(e);let r=n.stringify(t,i);"string"==typeof r||r&&"object"==typeof r&&"byteLength"in r&&"byteOffset"in r?i.value=r:i.result=r,a(e,i)})}}processSync(e){let t,n=!1;return this.freeze(),nw("processSync",this.parser||this.Parser),nk("processSync",this.compiler||this.Compiler),this.process(e,function(e,i){n=!0,no(e),t=i}),nM("processSync","process",n),t}run(e,t,n){nz(e),this.freeze();let i=this.transformers;return n||"function"!=typeof t||(n=t,t=void 0),n?r(void 0,n):new Promise(r);function r(r,o){let s=nS(t);i.run(e,s,function(t,i,s){let a=i||e;t?o(t):r?r(a):n(void 0,a,s)})}}runSync(e,t){let n,i=!1;return this.run(e,t,function(e,t){no(e),n=t,i=!0}),nM("runSync","run",i),n}stringify(e,t){this.freeze();let n=nS(t),i=this.compiler||this.Compiler;return nk("stringify",i),nz(e),i(e,n)}use(e,...t){let n=this.attachers,i=this.namespace;if(n_("use",this.frozen),null==e);else if("function"==typeof e)s(e,t);else if("object"==typeof e)Array.isArray(e)?o(e):r(e);else throw TypeError("Expected usable value, not `"+e+"`");return this;function r(e){if(!("plugins"in e)&&!("settings"in e))throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");o(e.plugins),e.settings&&(i.settings=ns(!0,i.settings,e.settings))}function o(e){let t=-1;if(null==e);else if(Array.isArray(e))for(;++t<e.length;)!function(e){if("function"==typeof e)s(e,[]);else if("object"==typeof e){if(Array.isArray(e)){let[t,...n]=e;s(t,n)}else r(e)}else throw TypeError("Expected usable value, not `"+e+"`")}(e[t]);else throw TypeError("Expected a list of plugins, not `"+e+"`")}function s(e,t){let i=-1,r=-1;for(;++i<n.length;)if(n[i][0]===e){r=i;break}if(-1===r)n.push([e,...t]);else if(t.length>0){let[i,...o]=t,s=n[r][1];na(s)&&na(i)&&(i=ns(!0,s,i)),n[r]=[e,i,...o]}}}}let nx=new ny().freeze();function nw(e,t){if("function"!=typeof t)throw TypeError("Cannot `"+e+"` without `parser`")}function nk(e,t){if("function"!=typeof t)throw TypeError("Cannot `"+e+"` without `compiler`")}function n_(e,t){if(t)throw Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function nz(e){if(!na(e)||"string"!=typeof e.type)throw TypeError("Expected node, got `"+e+"`")}function nM(e,t,n){if(!n)throw Error("`"+e+"` finished async. Use `"+t+"` instead")}function nS(e){return e&&"object"==typeof e&&"message"in e&&"messages"in e?e:new nf(e)}let nC=[],nT={allowDangerousHtml:!0},nE=/^(https?|ircs?|mailto|xmpp)$/i,nA=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function nO(e){let t=function(e){let t=e.rehypePlugins||nC,n=e.remarkPlugins||nC,i=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...nT}:nT;return nx().use(tN).use(n).use(nr,i).use(t)}(e),n=function(e){let t=e.children||"",n=new nf;return"string"==typeof t&&(n.value=t),n}(e);return function(e,t){let n=t.allowedElements,i=t.allowElement,r=t.components,o=t.disallowedElements,s=t.skipHtml,a=t.unwrapDisallowed,l=t.urlTransform||nj;for(let e of nA)Object.hasOwn(t,e.from)&&(e.from,e.to&&e.to,e.id);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:"root"===e.type?e.children:[e]}),t1(e,function(e,t,r){if("raw"===e.type&&r&&"number"==typeof t)return s?r.children.splice(t,1):r.children[t]={type:"text",value:e.value},t;if("element"===e.type){let t;for(t in eu)if(Object.hasOwn(eu,t)&&Object.hasOwn(e.properties,t)){let n=e.properties[t],i=eu[t];(null===i||i.includes(e.tagName))&&(e.properties[t]=l(String(n||""),t,e))}}if("element"===e.type){let s=n?!n.includes(e.tagName):!!o&&o.includes(e.tagName);if(!s&&i&&"number"==typeof t&&(s=!i(e,t,r)),s&&r&&"number"==typeof t)return a&&e.children?r.children.splice(t,1,...e.children):r.children.splice(t,1),t}}),function(e,t){var n,i,r;let o;if(!t||void 0===t.Fragment)throw TypeError("Expected `Fragment` in options");let s=t.filePath||void 0;if(t.development){if("function"!=typeof t.jsxDEV)throw TypeError("Expected `jsxDEV` in options when `development: true`");n=t.jsxDEV,o=function(e,t,i,r){let o=Array.isArray(i.children),a=W(e);return n(t,i,r,o,{columnNumber:a?a.column-1:void 0,fileName:s,lineNumber:a?a.line:void 0},void 0)}}else{if("function"!=typeof t.jsx)throw TypeError("Expected `jsx` in production options");if("function"!=typeof t.jsxs)throw TypeError("Expected `jsxs` in production options");i=t.jsx,r=t.jsxs,o=function(e,t,n,o){let s=Array.isArray(n.children)?r:i;return o?s(t,n,o):s(t,n)}}let a={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:o,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:s,ignoreInvalidStyle:t.ignoreInvalidStyle||!1,passKeys:!1!==t.passKeys,passNode:t.passNode||!1,schema:"svg"===t.space?N:$,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:!1!==t.tableCellAlignToStyle},l=er(a,e,void 0);return l&&"string"!=typeof l?l:a.create(e,a.Fragment,{children:l||void 0},void 0)}(e,{Fragment:ed.Fragment,components:r,ignoreInvalidStyle:!0,jsx:ed.jsx,jsxs:ed.jsxs,passKeys:!0,passNode:!0})}(t.runSync(t.parse(n),n),e)}function nj(e){let t=e.indexOf(":"),n=e.indexOf("?"),i=e.indexOf("#"),r=e.indexOf("/");return -1===t||-1!==r&&t>r||-1!==n&&t>n||-1!==i&&t>i||nE.test(e.slice(0,t))?e:""}},41452:function(e,t,n){"use strict";n.d(t,{V:function(){return s}});let i="undefined"==typeof Symbol?"__ͼ":Symbol.for("ͼ"),r="undefined"==typeof Symbol?"__styleSet"+Math.floor(1e8*Math.random()):Symbol("styleSet"),o="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:{};class s{constructor(e,t){this.rules=[];let{finish:n}=t||{};function i(e){return/^@/.test(e)?[e]:e.split(/,\s*/)}for(let t in e)!function e(t,r,o,s){let a=[],l=/^@(\w+)\b/.exec(t[0]),c=l&&"keyframes"==l[1];if(l&&null==r)return o.push(t[0]+";");for(let n in r){let s=r[n];if(/&/.test(n))e(n.split(/,\s*/).map(e=>t.map(t=>e.replace(/&/,t))).reduce((e,t)=>e.concat(t)),s,o);else if(s&&"object"==typeof s){if(!l)throw RangeError("The value of a property ("+n+") should be a primitive value.");e(i(n),s,a,c)}else null!=s&&a.push(n.replace(/_.*/,"").replace(/[A-Z]/g,e=>"-"+e.toLowerCase())+": "+s+";")}(a.length||c)&&o.push((!n||l||s?t:t.map(n)).join(", ")+" {"+a.join(" ")+"}")}(i(t),e[t],this.rules)}getRules(){return this.rules.join("\n")}static newName(){let e=o[i]||1;return o[i]=e+1,"ͼ"+e.toString(36)}static mount(e,t,n){let i=e[r],o=n&&n.nonce;i?o&&i.setNonce(o):i=new l(e,o),i.mount(Array.isArray(t)?t:[t],e)}}let a=new Map;class l{constructor(e,t){let n=e.ownerDocument||e,i=n.defaultView;if(!e.head&&e.adoptedStyleSheets&&i.CSSStyleSheet){let t=a.get(n);if(t)return e[r]=t;this.sheet=new i.CSSStyleSheet,a.set(n,this)}else this.styleTag=n.createElement("style"),t&&this.styleTag.setAttribute("nonce",t);this.modules=[],e[r]=this}mount(e,t){let n=this.sheet,i=0,r=0;for(let t=0;t<e.length;t++){let o=e[t],s=this.modules.indexOf(o);if(s<r&&s>-1&&(this.modules.splice(s,1),r--,s=-1),-1==s){if(this.modules.splice(r++,0,o),n)for(let e=0;e<o.rules.length;e++)n.insertRule(o.rules[e],i++)}else{for(;r<s;)i+=this.modules[r++].rules.length;i+=o.rules.length,r++}}if(n)0>t.adoptedStyleSheets.indexOf(this.sheet)&&(t.adoptedStyleSheets=[this.sheet,...t.adoptedStyleSheets]);else{let e="";for(let t=0;t<this.modules.length;t++)e+=this.modules[t].getRules()+"\n";this.styleTag.textContent=e;let n=t.head||t;this.styleTag.parentNode!=n&&n.insertBefore(this.styleTag,n.firstChild)}}setNonce(e){this.styleTag&&this.styleTag.getAttribute("nonce")!=e&&this.styleTag.setAttribute("nonce",e)}}},87446:function(e,t,n){"use strict";let i;n.d(t,{dy:function(){return L}});var r=n(1506),o=n(75271);let s=o.createContext({drawerRef:{current:null},overlayRef:{current:null},onPress:()=>{},onRelease:()=>{},onDrag:()=>{},onNestedDrag:()=>{},onNestedOpenChange:()=>{},onNestedRelease:()=>{},openProp:void 0,dismissible:!1,isOpen:!1,isDragging:!1,keyboardIsOpen:{current:!1},snapPointsOffset:null,snapPoints:null,handleOnly:!1,modal:!1,shouldFade:!1,activeSnapPoint:null,onOpenChange:()=>{},setActiveSnapPoint:()=>{},closeDrawer:()=>{},direction:"bottom",shouldScaleBackground:!1,setBackgroundColorOnScale:!0,noBodyStyles:!1,container:null,autoFocus:!1}),a=()=>{let e=o.useContext(s);if(!e)throw Error("useDrawerContext must be used within a Drawer.Root");return e};!function(e){if(!e||"undefined"==typeof document)return;let t=document.head||document.getElementsByTagName("head")[0],n=document.createElement("style");n.type="text/css",t.appendChild(n),n.styleSheet?n.styleSheet.cssText=e:n.appendChild(document.createTextNode(e))}("[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32, .72, 0, 1);animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,100%,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,-100%,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(-100%,0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(100%,0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32, .72, 0, 1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true])::after{content:'';position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]::after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]::after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]::after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]::after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not(\n[data-state=closed]\n){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:active,[data-vaul-handle]:hover{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover:hover) and (pointer:fine){[data-vaul-drawer]{user-select:none}}@media (pointer:fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{from{transform:translate3d(0,100%,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToBottom{to{transform:translate3d(0,100%,0)}}@keyframes slideFromTop{from{transform:translate3d(0,-100%,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToTop{to{transform:translate3d(0,-100%,0)}}@keyframes slideFromLeft{from{transform:translate3d(-100%,0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToLeft{to{transform:translate3d(-100%,0,0)}}@keyframes slideFromRight{from{transform:translate3d(100%,0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToRight{to{transform:translate3d(100%,0,0)}}");let l="undefined"!=typeof window?o.useLayoutEffect:o.useEffect;function c(...e){return(...t)=>{for(let n of e)"function"==typeof n&&n(...t)}}function h(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function u(){return d(/^iPhone/)||d(/^iPad/)||d(/^Mac/)&&navigator.maxTouchPoints>1}function d(e){return"undefined"!=typeof window&&null!=window.navigator?e.test(window.navigator.platform):void 0}let f="undefined"!=typeof document&&window.visualViewport;function p(e){let t=window.getComputedStyle(e);return/(auto|scroll)/.test(t.overflow+t.overflowX+t.overflowY)}function m(e){for(p(e)&&(e=e.parentElement);e&&!p(e);)e=e.parentElement;return e||document.scrollingElement||document.documentElement}let g=new Set(["checkbox","radio","range","color","file","image","button","submit","reset"]),v=0;function b(e,t,n,i){return e.addEventListener(t,n,i),()=>{e.removeEventListener(t,n,i)}}function y(e){let t=document.scrollingElement||document.documentElement;for(;e&&e!==t;){let t=m(e);if(t!==document.documentElement&&t!==document.body&&t!==e){let n=t.getBoundingClientRect().top,i=e.getBoundingClientRect().top;e.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom+24&&(t.scrollTop+=i-n)}e=t.parentElement}}function x(e){return e instanceof HTMLInputElement&&!g.has(e.type)||e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable}function w(...e){return o.useCallback(function(...e){return t=>e.forEach(e=>{"function"==typeof e?e(t):null!=e&&(e.current=t)})}(...e),e)}let k=new WeakMap;function _(e,t,n=!1){if(!e||!(e instanceof HTMLElement))return;let i={};Object.entries(t).forEach(([t,n])=>{if(t.startsWith("--")){e.style.setProperty(t,n);return}i[t]=e.style[t],e.style[t]=n}),n||k.set(e,i)}let z=e=>{switch(e){case"top":case"bottom":return!0;case"left":case"right":return!1;default:return e}};function M(e,t){if(!e)return null;let n=window.getComputedStyle(e),i=n.transform||n.webkitTransform||n.mozTransform,r=i.match(/^matrix3d\((.+)\)$/);return r?parseFloat(r[1].split(", ")[z(t)?13:12]):(r=i.match(/^matrix\((.+)\)$/))?parseFloat(r[1].split(", ")[z(t)?5:4]):null}function S(e,t){if(!e)return()=>{};let n=e.style.cssText;return Object.assign(e.style,t),()=>{e.style.cssText=n}}let C={DURATION:.5,EASE:[.32,.72,0,1]},T="vaul-dragging";function E(e){let t=o.useRef(e);return o.useEffect(()=>{t.current=e}),o.useMemo(()=>(...e)=>null==t.current?void 0:t.current.call(t,...e),[])}function A({prop:e,defaultProp:t,onChange:n=()=>{}}){let[i,r]=function({defaultProp:e,onChange:t}){let n=o.useState(e),[i]=n,r=o.useRef(i),s=E(t);return o.useEffect(()=>{r.current!==i&&(s(i),r.current=i)},[i,r,s]),n}({defaultProp:t,onChange:n}),s=void 0!==e,a=s?e:i,l=E(n);return[a,o.useCallback(t=>{if(s){let n="function"==typeof t?t(e):t;n!==e&&l(n)}else r(t)},[s,e,r,l])]}let O=()=>()=>{},j=null;function P({open:e,onOpenChange:t,children:n,onDrag:a,onRelease:d,snapPoints:p,shouldScaleBackground:g=!1,setBackgroundColorOnScale:w=!0,closeThreshold:S=.25,scrollLockTimeout:E=100,dismissible:O=!0,handleOnly:P=!1,fadeFromIndex:I=p&&p.length-1,activeSnapPoint:$,setActiveSnapPoint:N,fixed:L,modal:D=!0,onClose:H,nested:R,noBodyStyles:B,direction:V="bottom",defaultOpen:F=!1,disablePreventScroll:U=!0,snapToSequentialPoint:W=!1,preventScrollRestoration:q=!1,repositionInputs:J=!0,onAnimationEnd:Z,container:Y,autoFocus:Q=!1}){var X,G;let[K=!1,ee]=A({defaultProp:F,prop:e,onChange:e=>{null==t||t(e),e||R||eA(),setTimeout(()=>{null==Z||Z(e)},1e3*C.DURATION),e&&!D&&"undefined"!=typeof window&&window.requestAnimationFrame(()=>{document.body.style.pointerEvents="auto"}),e||(document.body.style.pointerEvents="auto")}}),[et,en]=o.useState(!1),[ei,er]=o.useState(!1),[eo,es]=o.useState(!1),ea=o.useRef(null),el=o.useRef(null),ec=o.useRef(null),eh=o.useRef(null),eu=o.useRef(null),ed=o.useRef(!1),ef=o.useRef(null),ep=o.useRef(0),em=o.useRef(!1),eg=o.useRef(0),ev=o.useRef(null),eb=o.useRef((null==(X=ev.current)?void 0:X.getBoundingClientRect().height)||0),ey=o.useRef((null==(G=ev.current)?void 0:G.getBoundingClientRect().width)||0),ex=o.useRef(0),ew=o.useCallback(e=>{p&&e===eS.length-1&&(el.current=new Date)},[]),{activeSnapPoint:ek,activeSnapPointIndex:e_,setActiveSnapPoint:ez,onRelease:eM,snapPointsOffset:eS,onDrag:eC,shouldFade:eT,getPercentageDragged:eE}=function({activeSnapPointProp:e,setActiveSnapPointProp:t,snapPoints:n,drawerRef:i,overlayRef:r,fadeFromIndex:s,onSnapPointChange:a,direction:l="bottom",container:c,snapToSequentialPoint:h}){let[u,d]=A({prop:e,defaultProp:null==n?void 0:n[0],onChange:t}),[f,p]=o.useState("undefined"!=typeof window?{innerWidth:window.innerWidth,innerHeight:window.innerHeight}:void 0);o.useEffect(()=>{function e(){p({innerWidth:window.innerWidth,innerHeight:window.innerHeight})}return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);let m=o.useMemo(()=>u===(null==n?void 0:n[n.length-1])||null,[n,u]),g=o.useMemo(()=>null==n?void 0:n.findIndex(e=>e===u),[n,u]),v=n&&n.length>0&&(s||0===s)&&!Number.isNaN(s)&&n[s]===u||!n,b=o.useMemo(()=>{var e;let t=c?{width:c.getBoundingClientRect().width,height:c.getBoundingClientRect().height}:"undefined"!=typeof window?{width:window.innerWidth,height:window.innerHeight}:{width:0,height:0};return null!=(e=null==n?void 0:n.map(e=>{let n="string"==typeof e,i=0;if(n&&(i=parseInt(e,10)),z(l)){let r=n?i:f?e*t.height:0;return f?"bottom"===l?t.height-r:-t.height+r:r}let r=n?i:f?e*t.width:0;return f?"right"===l?t.width-r:-t.width+r:r}))?e:[]},[n,f,c]),y=o.useMemo(()=>null!==g?null==b?void 0:b[g]:null,[b,g]),x=o.useCallback(e=>{var t;let o=null!=(t=null==b?void 0:b.findIndex(t=>t===e))?t:null;a(o),_(i.current,{transition:`transform ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`,transform:z(l)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`}),b&&o!==b.length-1&&o!==s&&o<s?_(r.current,{transition:`opacity ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`,opacity:"0"}):_(r.current,{transition:`opacity ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`,opacity:"1"}),d(null==n?void 0:n[Math.max(o,0)])},[i.current,n,b,s,r,d]);return o.useEffect(()=>{if(u||e){var t;let i=null!=(t=null==n?void 0:n.findIndex(t=>t===e||t===u))?t:-1;b&&-1!==i&&"number"==typeof b[i]&&x(b[i])}},[u,e,n,b,x]),{isLastSnapPoint:m,activeSnapPoint:u,shouldFade:v,getPercentageDragged:function(e,t){if(!n||"number"!=typeof g||!b||void 0===s)return null;let i=g===s-1;if(g>=s&&t)return 0;if(i&&!t)return 1;if(!v&&!i)return null;let r=i?g+1:g-1,o=e/Math.abs(i?b[r]-b[r-1]:b[r+1]-b[r]);return i?1-o:o},setActiveSnapPoint:d,activeSnapPointIndex:g,onRelease:function({draggedDistance:e,closeDrawer:t,velocity:i,dismissible:o}){if(void 0===s)return;let a="bottom"===l||"right"===l?(null!=y?y:0)-e:(null!=y?y:0)+e,c=g===s-1,u=0===g,d=e>0;if(c&&_(r.current,{transition:`opacity ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`}),!h&&i>2&&!d){o?t():x(b[0]);return}if(!h&&i>2&&d&&b&&n){x(b[n.length-1]);return}let f=null==b?void 0:b.reduce((e,t)=>"number"!=typeof e||"number"!=typeof t?e:Math.abs(t-a)<Math.abs(e-a)?t:e),p=z(l)?window.innerHeight:window.innerWidth;if(i>.4&&Math.abs(e)<.4*p){let e=d?1:-1;if(e>0&&m){x(b[n.length-1]);return}if(u&&e<0&&o&&t(),null===g)return;x(b[g+e]);return}x(f)},onDrag:function({draggedDistance:e}){if(null===y)return;let t="bottom"===l||"right"===l?y-e:y+e;("bottom"===l||"right"===l)&&t<b[b.length-1]||("top"===l||"left"===l)&&t>b[b.length-1]||_(i.current,{transform:z(l)?`translate3d(0, ${t}px, 0)`:`translate3d(${t}px, 0, 0)`})},snapPointsOffset:b}}({snapPoints:p,activeSnapPointProp:$,setActiveSnapPointProp:N,drawerRef:ev,fadeFromIndex:I,overlayRef:ea,onSnapPointChange:ew,direction:V,container:Y,snapToSequentialPoint:W});!function(e={}){let{isDisabled:t}=e;l(()=>{if(!t){var e,n,r;let t,o,s,a,l,h,d;return 1==++v&&u()&&(s=0,a=window.pageXOffset,l=window.pageYOffset,h=c((e=document.documentElement,n="paddingRight",r=`${window.innerWidth-document.documentElement.clientWidth}px`,o=e.style[n],e.style[n]=r,()=>{e.style[n]=o})),window.scrollTo(0,0),d=c(b(document,"touchstart",e=>{((t=m(e.target))!==document.documentElement||t!==document.body)&&(s=e.changedTouches[0].pageY)},{passive:!1,capture:!0}),b(document,"touchmove",e=>{if(!t||t===document.documentElement||t===document.body){e.preventDefault();return}let n=e.changedTouches[0].pageY,i=t.scrollTop,r=t.scrollHeight-t.clientHeight;0!==r&&((i<=0&&n>s||i>=r&&n<s)&&e.preventDefault(),s=n)},{passive:!1,capture:!0}),b(document,"touchend",e=>{let t=e.target;x(t)&&t!==document.activeElement&&(e.preventDefault(),t.style.transform="translateY(-2000px)",t.focus(),requestAnimationFrame(()=>{t.style.transform=""}))},{passive:!1,capture:!0}),b(document,"focus",e=>{let t=e.target;x(t)&&(t.style.transform="translateY(-2000px)",requestAnimationFrame(()=>{t.style.transform="",f&&(f.height<window.innerHeight?requestAnimationFrame(()=>{y(t)}):f.addEventListener("resize",()=>y(t),{once:!0}))}))},!0),b(window,"scroll",()=>{window.scrollTo(0,0)})),i=()=>{h(),d(),window.scrollTo(a,l)}),()=>{0==--v&&(null==i||i())}}},[t])}({isDisabled:!K||ei||!D||eo||!et||!J||!U});let{restorePositionSetting:eA}=function({isOpen:e,modal:t,nested:n,hasBeenOpened:i,preventScrollRestoration:r,noBodyStyles:s}){let[a,l]=o.useState(()=>"undefined"!=typeof window?window.location.href:""),c=o.useRef(0),u=o.useCallback(()=>{if(h()&&null===j&&e&&!s){j={position:document.body.style.position,top:document.body.style.top,left:document.body.style.left,height:document.body.style.height,right:"unset"};let{scrollX:e,innerHeight:t}=window;document.body.style.setProperty("position","fixed","important"),Object.assign(document.body.style,{top:`${-c.current}px`,left:`${-e}px`,right:"0px",height:"auto"}),window.setTimeout(()=>window.requestAnimationFrame(()=>{let e=t-window.innerHeight;e&&c.current>=t&&(document.body.style.top=`${-(c.current+e)}px`)}),300)}},[e]),d=o.useCallback(()=>{if(h()&&null!==j&&!s){let e=-parseInt(document.body.style.top,10),t=-parseInt(document.body.style.left,10);Object.assign(document.body.style,j),window.requestAnimationFrame(()=>{if(r&&a!==window.location.href){l(window.location.href);return}window.scrollTo(t,e)}),j=null}},[a]);return o.useEffect(()=>{function e(){c.current=window.scrollY}return e(),window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}},[]),o.useEffect(()=>{n||!i||(e?(window.matchMedia("(display-mode: standalone)").matches||u(),t||window.setTimeout(()=>{d()},500)):d())},[e,i,a,t,n,u,d]),{restorePositionSetting:d}}({isOpen:K,modal:D,nested:R,hasBeenOpened:et,preventScrollRestoration:q,noBodyStyles:B});function eO(){return(window.innerWidth-26)/window.innerWidth}function ej(e,t){var n,i;let r=e,o=null==(n=window.getSelection())?void 0:n.toString(),s=ev.current?M(ev.current,V):null,a=new Date;if(r.hasAttribute("data-vaul-no-drag")||r.closest("[data-vaul-no-drag]"))return!1;if("right"===V||"left"===V)return!0;if(el.current&&a.getTime()-el.current.getTime()<500)return!1;if(null!==s&&("bottom"===V?s>0:s<0))return!0;if(o&&o.length>0)return!1;if(a.getTime()-(null==(i=eu.current)?void 0:i.getTime())<E&&0===s||t)return eu.current=a,!1;for(;r;){if(r.scrollHeight>r.clientHeight){if(0!==r.scrollTop)return eu.current=new Date,!1;if("dialog"===r.getAttribute("role"))break}r=r.parentNode}return!0}function eP(e){ei&&ev.current&&(ev.current.classList.remove(T),ed.current=!1,er(!1),eh.current=new Date),null==H||H(),e||ee(!1),setTimeout(()=>{p&&ez(p[0])},1e3*C.DURATION)}function eI(){if(!ev.current)return;let e=document.querySelector("[data-vaul-drawer-wrapper]"),t=M(ev.current,V);_(ev.current,{transform:"translate3d(0, 0, 0)",transition:`transform ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`}),_(ea.current,{transition:`opacity ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`,opacity:"1"}),g&&t&&t>0&&K&&_(e,{borderRadius:"8px",overflow:"hidden",...z(V)?{transform:`scale(${eO()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,transformOrigin:"top"}:{transform:`scale(${eO()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,transformOrigin:"left"},transitionProperty:"transform, border-radius",transitionDuration:`${C.DURATION}s`,transitionTimingFunction:`cubic-bezier(${C.EASE.join(",")})`},!0)}return o.useEffect(()=>{var e;function t(){if(ev.current&&J&&(x(document.activeElement)||em.current)){var e;let t=(null==(e=window.visualViewport)?void 0:e.height)||0,n=window.innerHeight,i=n-t,r=ev.current.getBoundingClientRect().height||0;ex.current||(ex.current=r);let o=ev.current.getBoundingClientRect().top;if(Math.abs(eg.current-i)>60&&(em.current=!em.current),p&&p.length>0&&eS&&e_&&(i+=eS[e_]||0),eg.current=i,r>t||em.current){let e=ev.current.getBoundingClientRect().height,s=e;e>t&&(s=t-(r>.8*n?o:26)),L?ev.current.style.height=`${e-Math.max(i,0)}px`:ev.current.style.height=`${Math.max(s,t-o)}px`}else ev.current.style.height=`${ex.current}px`;p&&p.length>0&&!em.current?ev.current.style.bottom="0px":ev.current.style.bottom=`${Math.max(i,0)}px`}}return null==(e=window.visualViewport)||e.addEventListener("resize",t),()=>{var e;return null==(e=window.visualViewport)?void 0:e.removeEventListener("resize",t)}},[e_,p,eS]),o.useEffect(()=>(K&&(_(document.documentElement,{scrollBehavior:"auto"}),el.current=new Date),()=>{!function(e,t){if(!e||!(e instanceof HTMLElement))return;let n=k.get(e);n&&(e.style[t]=n[t])}(document.documentElement,"scrollBehavior")}),[K]),o.createElement(r.fC,{defaultOpen:F,onOpenChange:e=>{(O||e)&&(e?en(!0):eP(!0),ee(e))},open:K},o.createElement(s.Provider,{value:{activeSnapPoint:ek,snapPoints:p,setActiveSnapPoint:ez,drawerRef:ev,overlayRef:ea,onOpenChange:t,onPress:function(e){var t,n;(O||p)&&(!ev.current||ev.current.contains(e.target))&&(eb.current=(null==(t=ev.current)?void 0:t.getBoundingClientRect().height)||0,ey.current=(null==(n=ev.current)?void 0:n.getBoundingClientRect().width)||0,er(!0),ec.current=new Date,u()&&window.addEventListener("touchend",()=>ed.current=!1,{once:!0}),e.target.setPointerCapture(e.pointerId),ep.current=z(V)?e.pageY:e.pageX)},onRelease:function(e){var t,n;if(!ei||!ev.current)return;ev.current.classList.remove(T),ed.current=!1,er(!1),eh.current=new Date;let i=M(ev.current,V);if(!ej(e.target,!1)||!i||Number.isNaN(i)||null===ec.current)return;let r=eh.current.getTime()-ec.current.getTime(),o=ep.current-(z(V)?e.pageY:e.pageX),s=Math.abs(o)/r;if(s>.05&&(es(!0),setTimeout(()=>{es(!1)},200)),p){eM({draggedDistance:o*("bottom"===V||"right"===V?1:-1),closeDrawer:eP,velocity:s,dismissible:O}),null==d||d(e,!0);return}if("bottom"===V||"right"===V?o>0:o<0){eI(),null==d||d(e,!0);return}if(s>.4){eP(),null==d||d(e,!1);return}let a=Math.min(null!=(t=ev.current.getBoundingClientRect().height)?t:0,window.innerHeight),l=Math.min(null!=(n=ev.current.getBoundingClientRect().width)?n:0,window.innerWidth);if(Math.abs(i)>=("left"===V||"right"===V?l:a)*S){eP(),null==d||d(e,!1);return}null==d||d(e,!0),eI()},onDrag:function(e){if(ev.current&&ei){let t="bottom"===V||"right"===V?1:-1,n=(ep.current-(z(V)?e.pageY:e.pageX))*t,i=n>0,r=p&&!O&&!i;if(r&&0===e_)return;let o=Math.abs(n),s=document.querySelector("[data-vaul-drawer-wrapper]"),l=o/("bottom"===V||"top"===V?eb.current:ey.current),c=eE(o,i);if(null!==c&&(l=c),r&&l>=1||!ed.current&&!ej(e.target,i))return;if(ev.current.classList.add(T),ed.current=!0,_(ev.current,{transition:"none"}),_(ea.current,{transition:"none"}),p&&eC({draggedDistance:n}),i&&!p){let e=Math.min(-(8*(Math.log(n+1)-2)*1),0)*t;_(ev.current,{transform:z(V)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`});return}let h=1-l;if((eT||I&&e_===I-1)&&(null==a||a(e,l),_(ea.current,{opacity:`${h}`,transition:"none"},!0)),s&&ea.current&&g){let e=Math.min(eO()+l*(1-eO()),1),t=8-8*l,n=Math.max(0,14-14*l);_(s,{borderRadius:`${t}px`,transform:z(V)?`scale(${e}) translate3d(0, ${n}px, 0)`:`scale(${e}) translate3d(${n}px, 0, 0)`,transition:"none"},!0)}if(!p){let e=o*t;_(ev.current,{transform:z(V)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`})}}},dismissible:O,handleOnly:P,isOpen:K,isDragging:ei,shouldFade:eT,closeDrawer:eP,onNestedDrag:function(e,t){if(t<0)return;let n=(window.innerWidth-16)/window.innerWidth,i=n+t*(1-n),r=-16+16*t;_(ev.current,{transform:z(V)?`scale(${i}) translate3d(0, ${r}px, 0)`:`scale(${i}) translate3d(${r}px, 0, 0)`,transition:"none"})},onNestedOpenChange:function(e){let t=e?(window.innerWidth-16)/window.innerWidth:1;ef.current&&window.clearTimeout(ef.current),_(ev.current,{transition:`transform ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`,transform:`scale(${t}) translate3d(0, ${e?-16:0}px, 0)`}),!e&&ev.current&&(ef.current=setTimeout(()=>{let e=M(ev.current,V);_(ev.current,{transition:"none",transform:z(V)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`})},500))},onNestedRelease:function(e,t){let n=z(V)?window.innerHeight:window.innerWidth,i=t?(n-16)/n:1,r=t?-16:0;t&&_(ev.current,{transition:`transform ${C.DURATION}s cubic-bezier(${C.EASE.join(",")})`,transform:z(V)?`scale(${i}) translate3d(0, ${r}px, 0)`:`scale(${i}) translate3d(${r}px, 0, 0)`})},keyboardIsOpen:em,modal:D,snapPointsOffset:eS,direction:V,shouldScaleBackground:g,setBackgroundColorOnScale:w,noBodyStyles:B,container:Y,autoFocus:Q}},n))}let I=o.forwardRef(function({...e},t){let{overlayRef:n,snapPoints:i,onRelease:s,shouldFade:l,isOpen:c,modal:h}=a(),u=w(t,n),d=i&&i.length>0;return h?o.createElement(r.aV,{onMouseUp:s,ref:u,"data-vaul-overlay":"","data-vaul-snap-points":c&&d?"true":"false","data-vaul-snap-points-overlay":c&&l?"true":"false",...e}):("undefined"!=typeof window&&window.requestAnimationFrame(()=>{document.body.style.pointerEvents="auto"}),null)});I.displayName="Drawer.Overlay";let $=o.forwardRef(function({onPointerDownOutside:e,style:t,onOpenAutoFocus:n,...i},s){let{drawerRef:l,onPress:c,onRelease:h,onDrag:u,keyboardIsOpen:d,snapPointsOffset:f,modal:p,isOpen:m,direction:g,snapPoints:v,container:b,handleOnly:y,autoFocus:x}=a(),[k,_]=o.useState(!1),M=w(s,l),T=o.useRef(null),E=o.useRef(null),A=o.useRef(!1),j=v&&v.length>0;!function(){let{direction:e,isOpen:t,shouldScaleBackground:n,setBackgroundColorOnScale:i,noBodyStyles:r}=a(),s=o.useRef(null),l=(0,o.useMemo)(()=>document.body.style.backgroundColor,[]);function c(){return(window.innerWidth-26)/window.innerWidth}o.useEffect(()=>{if(t&&n){s.current&&clearTimeout(s.current);let t=document.querySelector("[data-vaul-drawer-wrapper]")||document.querySelector("[vaul-drawer-wrapper]");if(!t)return;!function(...e){}(i&&!r?S(document.body,{background:"black"}):O,S(t,{transformOrigin:z(e)?"top":"left",transitionProperty:"transform, border-radius",transitionDuration:`${C.DURATION}s`,transitionTimingFunction:`cubic-bezier(${C.EASE.join(",")})`}));let n=S(t,{borderRadius:"8px",overflow:"hidden",...z(e)?{transform:`scale(${c()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`}:{transform:`scale(${c()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`}});return()=>{n(),s.current=window.setTimeout(()=>{l?document.body.style.background=l:document.body.style.removeProperty("background")},1e3*C.DURATION)}}},[t,n,l])}();let P=(e,t,n=0)=>{if(A.current)return!0;let i=Math.abs(e.y),r=Math.abs(e.x),o=r>i,s=["bottom","right"].includes(t)?1:-1;if("left"===t||"right"===t){if(!(e.x*s<0)&&r>=0&&r<=n)return o}else if(!(e.y*s<0)&&i>=0&&i<=n)return!o;return A.current=!0,!0};function I(e){T.current=null,A.current=!1,h(e)}return o.useEffect(()=>{j&&window.requestAnimationFrame(()=>{_(!0)})},[]),o.createElement(r.VY,{"data-vaul-drawer-direction":g,"data-vaul-drawer":"","data-vaul-delayed-snap-points":k?"true":"false","data-vaul-snap-points":m&&j?"true":"false","data-vaul-custom-container":b?"true":"false",...i,ref:M,style:f&&f.length>0?{"--snap-point-height":`${f[0]}px`,...t}:t,onPointerDown:e=>{y||(null==i.onPointerDown||i.onPointerDown.call(i,e),T.current={x:e.pageX,y:e.pageY},c(e))},onOpenAutoFocus:e=>{null==n||n(e),x||e.preventDefault()},onPointerDownOutside:t=>{if(null==e||e(t),!p||t.defaultPrevented){t.preventDefault();return}d.current&&(d.current=!1)},onFocusOutside:e=>{if(!p){e.preventDefault();return}},onPointerMove:e=>{if(E.current=e,y||(null==i.onPointerMove||i.onPointerMove.call(i,e),!T.current))return;let t=e.pageY-T.current.y,n=e.pageX-T.current.x,r="touch"===e.pointerType?10:2;P({x:n,y:t},g,r)?u(e):(Math.abs(n)>r||Math.abs(t)>r)&&(T.current=null)},onPointerUp:e=>{null==i.onPointerUp||i.onPointerUp.call(i,e),T.current=null,A.current=!1,h(e)},onPointerOut:e=>{null==i.onPointerOut||i.onPointerOut.call(i,e),I(E.current)},onContextMenu:e=>{null==i.onContextMenu||i.onContextMenu.call(i,e),I(E.current)}})});$.displayName="Drawer.Content";let N=o.forwardRef(function({preventCycle:e=!1,children:t,...n},i){let{closeDrawer:r,isDragging:s,snapPoints:l,activeSnapPoint:c,setActiveSnapPoint:h,dismissible:u,handleOnly:d,isOpen:f,onPress:p,onDrag:m}=a(),g=o.useRef(null),v=o.useRef(!1);function b(){window.clearTimeout(g.current),v.current=!1}return o.createElement("div",{onClick:function(){if(v.current){b();return}window.setTimeout(()=>{!function(){if(s||e||v.current){b();return}if(b(),(!l||0===l.length)&&u||c===l[l.length-1]&&u){r();return}let t=l.findIndex(e=>e===c);-1!==t&&h(l[t+1])}()},120)},onPointerCancel:b,onPointerDown:e=>{d&&p(e),g.current=window.setTimeout(()=>{v.current=!0},250)},onPointerMove:e=>{d&&m(e)},ref:i,"data-vaul-drawer-visible":f?"true":"false","data-vaul-handle":"","aria-hidden":"true",...n},o.createElement("span",{"data-vaul-handle-hitarea":"","aria-hidden":"true"},t))});N.displayName="Drawer.Handle";let L={Root:P,NestedRoot:function({onDrag:e,onOpenChange:t,...n}){let{onNestedDrag:i,onNestedOpenChange:r,onNestedRelease:s}=a();if(!i)throw Error("Drawer.NestedRoot must be placed in another drawer");return o.createElement(P,{nested:!0,onClose:()=>{r(!1)},onDrag:(t,n)=>{i(t,n),null==e||e(t,n)},onOpenChange:e=>{e&&r(e)},onRelease:s,...n})},Content:$,Overlay:I,Trigger:r.xz,Portal:function(e){let t=a(),{container:n=t.container,...i}=e;return o.createElement(r.h_,{container:n,...i})},Handle:N,Close:r.x8,Title:r.Dx,Description:r.dk}},98943:function(e,t,n){"use strict";n.d(t,{YG:function(){return c},uY:function(){return r},ue:function(){return i}});for(var i={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"PrintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},r={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",221:"}",222:'"'},o="undefined"!=typeof navigator&&/Mac/.test(navigator.platform),s="undefined"!=typeof navigator&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),a=0;a<10;a++)i[48+a]=i[96+a]=String(a);for(var a=1;a<=24;a++)i[a+111]="F"+a;for(var a=65;a<=90;a++)i[a]=String.fromCharCode(a+32),r[a]=String.fromCharCode(a);for(var l in i)r.hasOwnProperty(l)||(r[l]=i[l]);function c(e){var t=!(o&&e.metaKey&&e.shiftKey&&!e.ctrlKey&&!e.altKey||s&&e.shiftKey&&e.key&&1==e.key.length||"Unidentified"==e.key)&&e.key||(e.shiftKey?r:i)[e.keyCode]||e.key||"Unidentified";return"Esc"==t&&(t="Escape"),"Del"==t&&(t="Delete"),"Left"==t&&(t="ArrowLeft"),"Up"==t&&(t="ArrowUp"),"Right"==t&&(t="ArrowRight"),"Down"==t&&(t="ArrowDown"),t}},23446:function(e,t,n){"use strict";n.d(t,{O:function(){return o}});var i=n(51221),r=(e,t,n)=>(i,r)=>({pastStates:n?.pastStates||[],futureStates:n?.futureStates||[],undo:(o=1)=>{if(r().pastStates.length){let s=n?.partialize?.(t())||t(),a=r().pastStates.splice(-o,o),l=a.shift();e(l),i({pastStates:r().pastStates,futureStates:r().futureStates.concat(n?.diff?.(s,l)||s,a.reverse())})}},redo:(o=1)=>{if(r().futureStates.length){let s=n?.partialize?.(t())||t(),a=r().futureStates.splice(-o,o),l=a.shift();e(l),i({pastStates:r().pastStates.concat(n?.diff?.(s,l)||s,a.reverse()),futureStates:r().futureStates})}},clear:()=>i({pastStates:[],futureStates:[]}),isTracking:!0,pause:()=>i({isTracking:!1}),resume:()=>i({isTracking:!0}),setOnSave:e=>i({_onSave:e}),_onSave:n?.onSave,_handleSet:(e,t,o,s)=>{n?.limit&&r().pastStates.length>=n?.limit&&r().pastStates.shift(),r()._onSave?.(e,o),i({pastStates:r().pastStates.concat(s||e),futureStates:[]})}}),o=(e,t)=>(n,o,s)=>{s.temporal=(0,i.M)(t?.wrapTemporal?.(r(n,o,t))||r(n,o,t));let a=t?.handleSet?.(s.temporal.getState()._handleSet)||s.temporal.getState()._handleSet,l=e=>{if(!s.temporal.getState().isTracking)return;let n=t?.partialize?.(o())||o(),i=t?.diff?.(e,n);null===i||t?.equality?.(e,n)||a(e,void 0,n,i)},c=s.setState;return s.setState=(...e)=>{let n=t?.partialize?.(o())||o();c(...e),l(n)},e((...e)=>{let i=t?.partialize?.(o())||o();n(...e),l(i)},o,s)}},19746:function(e,t,n){"use strict";n.d(t,{Ue:function(){return d},oR:function(){return h}});var i=n(51221),r=n(75271),o=n(60425);let{useDebugValue:s}=r,{useSyncExternalStoreWithSelector:a}=o,l=!1,c=e=>e;function h(e,t=c,n){n&&!l&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),l=!0);let i=a(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return s(i),i}let u=e=>{"function"!=typeof e&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");let t="function"==typeof e?(0,i.M)(e):e,n=(e,n)=>h(t,e,n);return Object.assign(n,t),n},d=e=>e?u(e):u},3397:function(e,t,n){"use strict";n.d(t,{n:function(){return U}});var i,r=Symbol.for("immer-nothing"),o=Symbol.for("immer-draftable"),s=Symbol.for("immer-state");function a(e,...t){throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var l=Object.getPrototypeOf;function c(e){return!!e&&!!e[s]}function h(e){return!!e&&(f(e)||Array.isArray(e)||!!e[o]||!!e.constructor?.[o]||b(e)||y(e))}var u=Object.prototype.constructor.toString(),d=new WeakMap;function f(e){if(!e||"object"!=typeof e)return!1;let t=Object.getPrototypeOf(e);if(null===t||t===Object.prototype)return!0;let n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;if(n===Object)return!0;if("function"!=typeof n)return!1;let i=d.get(n);return void 0===i&&(i=Function.toString.call(n),d.set(n,i)),i===u}function p(e,t,n=!0){0===m(e)?(n?Reflect.ownKeys(e):Object.keys(e)).forEach(n=>{t(n,e[n],e)}):e.forEach((n,i)=>t(i,n,e))}function m(e){let t=e[s];return t?t.type_:Array.isArray(e)?1:b(e)?2:y(e)?3:0}function g(e,t){return 2===m(e)?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function v(e,t,n){let i=m(e);2===i?e.set(t,n):3===i?e.add(n):e[t]=n}function b(e){return e instanceof Map}function y(e){return e instanceof Set}function x(e){return e.copy_||e.base_}function w(e,t){if(b(e))return new Map(e);if(y(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);let n=f(e);if(!0!==t&&("class_only"!==t||n)){let t=l(e);return null!==t&&n?{...e}:Object.assign(Object.create(t),e)}{let t=Object.getOwnPropertyDescriptors(e);delete t[s];let n=Reflect.ownKeys(t);for(let i=0;i<n.length;i++){let r=n[i],o=t[r];!1===o.writable&&(o.writable=!0,o.configurable=!0),(o.get||o.set)&&(t[r]={configurable:!0,writable:!0,enumerable:o.enumerable,value:e[r]})}return Object.create(l(e),t)}}function k(e,t=!1){return z(e)||c(e)||!h(e)||(m(e)>1&&Object.defineProperties(e,{set:_,add:_,clear:_,delete:_}),Object.freeze(e),t&&Object.values(e).forEach(e=>k(e,!0))),e}var _={value:function(){a(2)}};function z(e){return null===e||"object"!=typeof e||Object.isFrozen(e)}var M={};function S(e){let t=M[e];return t||a(0,e),t}function C(e,t){t&&(S("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function T(e){E(e),e.drafts_.forEach(O),e.drafts_=null}function E(e){e===i&&(i=e.parent_)}function A(e){return i={drafts_:[],parent_:i,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function O(e){let t=e[s];0===t.type_||1===t.type_?t.revoke_():t.revoked_=!0}function j(e,t){t.unfinalizedDrafts_=t.drafts_.length;let n=t.drafts_[0];return void 0!==e&&e!==n?(n[s].modified_&&(T(t),a(4)),h(e)&&(e=P(t,e),t.parent_||$(t,e)),t.patches_&&S("Patches").generateReplacementPatches_(n[s].base_,e,t.patches_,t.inversePatches_)):e=P(t,n,[]),T(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==r?e:void 0}function P(e,t,n){if(z(t))return t;let i=e.immer_.shouldUseStrictIteration(),r=t[s];if(!r)return p(t,(i,o)=>I(e,r,t,i,o,n),i),t;if(r.scope_!==e)return t;if(!r.modified_)return $(e,r.base_,!0),r.base_;if(!r.finalized_){r.finalized_=!0,r.scope_.unfinalizedDrafts_--;let t=r.copy_,o=t,s=!1;3===r.type_&&(o=new Set(t),t.clear(),s=!0),p(o,(i,o)=>I(e,r,t,i,o,n,s),i),$(e,t,!1),n&&e.patches_&&S("Patches").generatePatches_(r,n,e.patches_,e.inversePatches_)}return r.copy_}function I(e,t,n,i,r,o,s){if(null==r||"object"!=typeof r&&!s)return;let a=z(r);if(!a||s){if(c(r)){let s=P(e,r,o&&t&&3!==t.type_&&!g(t.assigned_,i)?o.concat(i):void 0);if(v(n,i,s),!c(s))return;e.canAutoFreeze_=!1}else s&&n.add(r);if(h(r)&&!a){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1||t&&t.base_&&t.base_[i]===r&&a)return;P(e,r),(!t||!t.scope_.parent_)&&"symbol"!=typeof i&&(b(n)?n.has(i):Object.prototype.propertyIsEnumerable.call(n,i))&&$(e,r)}}}function $(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&k(t,n)}var N={get(e,t){if(t===s)return e;let n=x(e);if(!g(n,t))return function(e,t,n){let i=H(t,n);return i?"value"in i?i.value:i.get?.call(e.draft_):void 0}(e,n,t);let i=n[t];return e.finalized_||!h(i)?i:i===D(e.base_,t)?(B(e),e.copy_[t]=V(i,e)):i},has:(e,t)=>t in x(e),ownKeys:e=>Reflect.ownKeys(x(e)),set(e,t,n){let i=H(x(e),t);if(i?.set)return i.set.call(e.draft_,n),!0;if(!e.modified_){let i=D(x(e),t),r=i?.[s];if(r&&r.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if((n===i?0!==n||1/n==1/i:n!=n&&i!=i)&&(void 0!==n||g(e.base_,t)))return!0;B(e),R(e)}return!!(e.copy_[t]===n&&(void 0!==n||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t]))||(e.copy_[t]=n,e.assigned_[t]=!0,!0)},deleteProperty:(e,t)=>(void 0!==D(e.base_,t)||t in e.base_?(e.assigned_[t]=!1,B(e),R(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0),getOwnPropertyDescriptor(e,t){let n=x(e),i=Reflect.getOwnPropertyDescriptor(n,t);return i?{writable:!0,configurable:1!==e.type_||"length"!==t,enumerable:i.enumerable,value:n[t]}:i},defineProperty(){a(11)},getPrototypeOf:e=>l(e.base_),setPrototypeOf(){a(12)}},L={};function D(e,t){let n=e[s];return(n?x(n):e)[t]}function H(e,t){if(!(t in e))return;let n=l(e);for(;n;){let e=Object.getOwnPropertyDescriptor(n,t);if(e)return e;n=l(n)}}function R(e){!e.modified_&&(e.modified_=!0,e.parent_&&R(e.parent_))}function B(e){e.copy_||(e.copy_=w(e.base_,e.scope_.immer_.useStrictShallowCopy_))}function V(e,t){let n=b(e)?S("MapSet").proxyMap_(e,t):y(e)?S("MapSet").proxySet_(e,t):function(e,t){let n=Array.isArray(e),r={type_:n?1:0,scope_:t?t.scope_:i,modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1},o=r,s=N;n&&(o=[r],s=L);let{revoke:a,proxy:l}=Proxy.revocable(o,s);return r.draft_=l,r.revoke_=a,l}(e,t);return(t?t.scope_:i).drafts_.push(n),n}p(N,(e,t)=>{L[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}}),L.deleteProperty=function(e,t){return L.set.call(this,e,t,void 0)},L.set=function(e,t,n){return N.set.call(this,e[0],t,n,e[0])};var F=new class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!0,this.produce=(e,t,n)=>{let i;if("function"==typeof e&&"function"!=typeof t){let n=t;t=e;let i=this;return function(e=n,...r){return i.produce(e,e=>t.call(this,e,...r))}}if("function"!=typeof t&&a(6),void 0!==n&&"function"!=typeof n&&a(7),h(e)){let r=A(this),o=V(e,void 0),s=!0;try{i=t(o),s=!1}finally{s?T(r):E(r)}return C(r,n),j(i,r)}if(e&&"object"==typeof e)a(1,e);else{if(void 0===(i=t(e))&&(i=e),i===r&&(i=void 0),this.autoFreeze_&&k(i,!0),n){let t=[],r=[];S("Patches").generateReplacementPatches_(e,i,t,r),n(t,r)}return i}},this.produceWithPatches=(e,t)=>{let n,i;return"function"==typeof e?(t,...n)=>this.produceWithPatches(t,t=>e(t,...n)):[this.produce(e,t,(e,t)=>{n=e,i=t}),n,i]},"boolean"==typeof e?.autoFreeze&&this.setAutoFreeze(e.autoFreeze),"boolean"==typeof e?.useStrictShallowCopy&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),"boolean"==typeof e?.useStrictIteration&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){var t;h(e)||a(8),c(e)&&(c(t=e)||a(10,t),e=function e(t){let n;if(!h(t)||z(t))return t;let i=t[s],r=!0;if(i){if(!i.modified_)return i.base_;i.finalized_=!0,n=w(t,i.scope_.immer_.useStrictShallowCopy_),r=i.scope_.immer_.shouldUseStrictIteration()}else n=w(t,!0);return p(n,(t,i)=>{v(n,t,e(i))},r),i&&(i.finalized_=!1),n}(t));let n=A(this),i=V(e,void 0);return i[s].isManual_=!0,E(n),i}finishDraft(e,t){let n=e&&e[s];n&&n.isManual_||a(9);let{scope_:i}=n;return C(i,t),j(void 0,i)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){let i=t[n];if(0===i.path.length&&"replace"===i.op){e=i.value;break}}n>-1&&(t=t.slice(n+1));let i=S("Patches").applyPatches_;return c(e)?i(e,t):this.produce(e,e=>i(e,t))}}().produce;let U=e=>(t,n,i)=>(i.setState=(e,n,...i)=>t("function"==typeof e?F(e):e,n,...i),e(i.setState,n,i))},64152:function(e,t,n){"use strict";n.d(t,{N:function(){return r}});let{useRef:i}=n(75271);function r(e){let t=i();return n=>{let i=e(n);return!function(e,t){if(Object.is(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[n,i]of e)if(!Object.is(i,t.get(n)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let i of n)if(!Object.prototype.hasOwnProperty.call(t,i)||!Object.is(e[i],t[i]))return!1;return!0}(t.current,i)?t.current=i:t.current}}},11267:function(e,t,n){"use strict";function i(e,t){if(Object.is(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[n,i]of e)if(!Object.is(i,t.get(n)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let i of n)if(!Object.prototype.hasOwnProperty.call(t,i)||!Object.is(e[i],t[i]))return!1;return!0}n.d(t,{X:function(){return i}})},75585:function(e,t,n){"use strict";n.d(t,{F:function(){return u},s:function(){return c}});var i=n(75271),r=n(60425),o=n(51221);let{useDebugValue:s}=i,{useSyncExternalStoreWithSelector:a}=r,l=e=>e;function c(e,t=l,n){let i=a(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return s(i),i}let h=(e,t)=>{let n=(0,o.M)(e),i=(e,i=t)=>c(n,e,i);return Object.assign(i,n),i},u=(e,t)=>e?h(e,t):h},51221:function(e,t,n){"use strict";n.d(t,{M:function(){return r}});let i=e=>{let t;let n=new Set,i=(e,i)=>{let r="function"==typeof e?e(t):e;if(!Object.is(r,t)){let e=t;t=(null!=i?i:"object"!=typeof r||null===r)?r:Object.assign({},t,r),n.forEach(n=>n(t,e))}},r=()=>t,o={setState:i,getState:r,getInitialState:()=>s,subscribe:e=>(n.add(e),()=>n.delete(e)),destroy:()=>{console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},s=t=e(i,r,o);return o},r=e=>e?i(e):i}}]);