(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const c of a)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(a){const c={};return a.integrity&&(c.integrity=a.integrity),a.referrerPolicy&&(c.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?c.credentials="include":a.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(a){if(a.ep)return;a.ep=!0;const c=n(a);fetch(a.href,c)}})();var Pu={exports:{}},Oo={},Lu={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kp;function Lv(){if(Kp)return pt;Kp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.iterator;function y(O){return O===null||typeof O!="object"?null:(O=g&&O[g]||O["@@iterator"],typeof O=="function"?O:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function x(O,te,Le){this.props=O,this.context=te,this.refs=M,this.updater=Le||S}x.prototype.isReactComponent={},x.prototype.setState=function(O,te){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,te,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function v(){}v.prototype=x.prototype;function L(O,te,Le){this.props=O,this.context=te,this.refs=M,this.updater=Le||S}var P=L.prototype=new v;P.constructor=L,E(P,x.prototype),P.isPureReactComponent=!0;var C=Array.isArray,H=Object.prototype.hasOwnProperty,F={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function k(O,te,Le){var K,he={},Se=null,le=null;if(te!=null)for(K in te.ref!==void 0&&(le=te.ref),te.key!==void 0&&(Se=""+te.key),te)H.call(te,K)&&!D.hasOwnProperty(K)&&(he[K]=te[K]);var Me=arguments.length-2;if(Me===1)he.children=Le;else if(1<Me){for(var Re=Array(Me),qe=0;qe<Me;qe++)Re[qe]=arguments[qe+2];he.children=Re}if(O&&O.defaultProps)for(K in Me=O.defaultProps,Me)he[K]===void 0&&(he[K]=Me[K]);return{$$typeof:s,type:O,key:Se,ref:le,props:he,_owner:F.current}}function b(O,te){return{$$typeof:s,type:O.type,key:te,ref:O.ref,props:O.props,_owner:O._owner}}function T(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function B(O){var te={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Le){return te[Le]})}var ne=/\/+/g;function J(O,te){return typeof O=="object"&&O!==null&&O.key!=null?B(""+O.key):te.toString(36)}function ce(O,te,Le,K,he){var Se=typeof O;(Se==="undefined"||Se==="boolean")&&(O=null);var le=!1;if(O===null)le=!0;else switch(Se){case"string":case"number":le=!0;break;case"object":switch(O.$$typeof){case s:case e:le=!0}}if(le)return le=O,he=he(le),O=K===""?"."+J(le,0):K,C(he)?(Le="",O!=null&&(Le=O.replace(ne,"$&/")+"/"),ce(he,te,Le,"",function(qe){return qe})):he!=null&&(T(he)&&(he=b(he,Le+(!he.key||le&&le.key===he.key?"":(""+he.key).replace(ne,"$&/")+"/")+O)),te.push(he)),1;if(le=0,K=K===""?".":K+":",C(O))for(var Me=0;Me<O.length;Me++){Se=O[Me];var Re=K+J(Se,Me);le+=ce(Se,te,Le,Re,he)}else if(Re=y(O),typeof Re=="function")for(O=Re.call(O),Me=0;!(Se=O.next()).done;)Se=Se.value,Re=K+J(Se,Me++),le+=ce(Se,te,Le,Re,he);else if(Se==="object")throw te=String(O),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return le}function fe(O,te,Le){if(O==null)return O;var K=[],he=0;return ce(O,K,"","",function(Se){return te.call(Le,Se,he++)}),K}function oe(O){if(O._status===-1){var te=O._result;te=te(),te.then(function(Le){(O._status===0||O._status===-1)&&(O._status=1,O._result=Le)},function(Le){(O._status===0||O._status===-1)&&(O._status=2,O._result=Le)}),O._status===-1&&(O._status=0,O._result=te)}if(O._status===1)return O._result.default;throw O._result}var ue={current:null},V={transition:null},de={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:V,ReactCurrentOwner:F};function $(){throw Error("act(...) is not supported in production builds of React.")}return pt.Children={map:fe,forEach:function(O,te,Le){fe(O,function(){te.apply(this,arguments)},Le)},count:function(O){var te=0;return fe(O,function(){te++}),te},toArray:function(O){return fe(O,function(te){return te})||[]},only:function(O){if(!T(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},pt.Component=x,pt.Fragment=n,pt.Profiler=a,pt.PureComponent=L,pt.StrictMode=r,pt.Suspense=h,pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,pt.act=$,pt.cloneElement=function(O,te,Le){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var K=E({},O.props),he=O.key,Se=O.ref,le=O._owner;if(te!=null){if(te.ref!==void 0&&(Se=te.ref,le=F.current),te.key!==void 0&&(he=""+te.key),O.type&&O.type.defaultProps)var Me=O.type.defaultProps;for(Re in te)H.call(te,Re)&&!D.hasOwnProperty(Re)&&(K[Re]=te[Re]===void 0&&Me!==void 0?Me[Re]:te[Re])}var Re=arguments.length-2;if(Re===1)K.children=Le;else if(1<Re){Me=Array(Re);for(var qe=0;qe<Re;qe++)Me[qe]=arguments[qe+2];K.children=Me}return{$$typeof:s,type:O.type,key:he,ref:Se,props:K,_owner:le}},pt.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:c,_context:O},O.Consumer=O},pt.createElement=k,pt.createFactory=function(O){var te=k.bind(null,O);return te.type=O,te},pt.createRef=function(){return{current:null}},pt.forwardRef=function(O){return{$$typeof:d,render:O}},pt.isValidElement=T,pt.lazy=function(O){return{$$typeof:_,_payload:{_status:-1,_result:O},_init:oe}},pt.memo=function(O,te){return{$$typeof:m,type:O,compare:te===void 0?null:te}},pt.startTransition=function(O){var te=V.transition;V.transition={};try{O()}finally{V.transition=te}},pt.unstable_act=$,pt.useCallback=function(O,te){return ue.current.useCallback(O,te)},pt.useContext=function(O){return ue.current.useContext(O)},pt.useDebugValue=function(){},pt.useDeferredValue=function(O){return ue.current.useDeferredValue(O)},pt.useEffect=function(O,te){return ue.current.useEffect(O,te)},pt.useId=function(){return ue.current.useId()},pt.useImperativeHandle=function(O,te,Le){return ue.current.useImperativeHandle(O,te,Le)},pt.useInsertionEffect=function(O,te){return ue.current.useInsertionEffect(O,te)},pt.useLayoutEffect=function(O,te){return ue.current.useLayoutEffect(O,te)},pt.useMemo=function(O,te){return ue.current.useMemo(O,te)},pt.useReducer=function(O,te,Le){return ue.current.useReducer(O,te,Le)},pt.useRef=function(O){return ue.current.useRef(O)},pt.useState=function(O){return ue.current.useState(O)},pt.useSyncExternalStore=function(O,te,Le){return ue.current.useSyncExternalStore(O,te,Le)},pt.useTransition=function(){return ue.current.useTransition()},pt.version="18.3.1",pt}var Zp;function sf(){return Zp||(Zp=1,Lu.exports=Lv()),Lu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function Nv(){if(Jp)return Oo;Jp=1;var s=sf(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var _,g={},y=null,S=null;m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(S=h.ref);for(_ in h)r.call(h,_)&&!c.hasOwnProperty(_)&&(g[_]=h[_]);if(d&&d.defaultProps)for(_ in h=d.defaultProps,h)g[_]===void 0&&(g[_]=h[_]);return{$$typeof:e,type:d,key:y,ref:S,props:g,_owner:a.current}}return Oo.Fragment=n,Oo.jsx=u,Oo.jsxs=u,Oo}var Qp;function Dv(){return Qp||(Qp=1,Pu.exports=Nv()),Pu.exports}var I=Dv(),Pt=sf(),sl={},Nu={exports:{}},Nn={},Du={exports:{}},Iu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em;function Iv(){return em||(em=1,(function(s){function e(V,de){var $=V.length;V.push(de);e:for(;0<$;){var O=$-1>>>1,te=V[O];if(0<a(te,de))V[O]=de,V[$]=te,$=O;else break e}}function n(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var de=V[0],$=V.pop();if($!==de){V[0]=$;e:for(var O=0,te=V.length,Le=te>>>1;O<Le;){var K=2*(O+1)-1,he=V[K],Se=K+1,le=V[Se];if(0>a(he,$))Se<te&&0>a(le,he)?(V[O]=le,V[Se]=$,O=Se):(V[O]=he,V[K]=$,O=K);else if(Se<te&&0>a(le,$))V[O]=le,V[Se]=$,O=Se;else break e}}return de}function a(V,de){var $=V.sortIndex-de.sortIndex;return $!==0?$:V.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],m=[],_=1,g=null,y=3,S=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(V){for(var de=n(m);de!==null;){if(de.callback===null)r(m);else if(de.startTime<=V)r(m),de.sortIndex=de.expirationTime,e(h,de);else break;de=n(m)}}function C(V){if(M=!1,P(V),!E)if(n(h)!==null)E=!0,oe(H);else{var de=n(m);de!==null&&ue(C,de.startTime-V)}}function H(V,de){E=!1,M&&(M=!1,v(k),k=-1),S=!0;var $=y;try{for(P(de),g=n(h);g!==null&&(!(g.expirationTime>de)||V&&!B());){var O=g.callback;if(typeof O=="function"){g.callback=null,y=g.priorityLevel;var te=O(g.expirationTime<=de);de=s.unstable_now(),typeof te=="function"?g.callback=te:g===n(h)&&r(h),P(de)}else r(h);g=n(h)}if(g!==null)var Le=!0;else{var K=n(m);K!==null&&ue(C,K.startTime-de),Le=!1}return Le}finally{g=null,y=$,S=!1}}var F=!1,D=null,k=-1,b=5,T=-1;function B(){return!(s.unstable_now()-T<b)}function ne(){if(D!==null){var V=s.unstable_now();T=V;var de=!0;try{de=D(!0,V)}finally{de?J():(F=!1,D=null)}}else F=!1}var J;if(typeof L=="function")J=function(){L(ne)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,fe=ce.port2;ce.port1.onmessage=ne,J=function(){fe.postMessage(null)}}else J=function(){x(ne,0)};function oe(V){D=V,F||(F=!0,J())}function ue(V,de){k=x(function(){V(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,oe(H))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return n(h)},s.unstable_next=function(V){switch(y){case 1:case 2:case 3:var de=3;break;default:de=y}var $=y;y=de;try{return V()}finally{y=$}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,de){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var $=y;y=V;try{return de()}finally{y=$}},s.unstable_scheduleCallback=function(V,de,$){var O=s.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?O+$:O):$=O,V){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=$+te,V={id:_++,callback:de,priorityLevel:V,startTime:$,expirationTime:te,sortIndex:-1},$>O?(V.sortIndex=$,e(m,V),n(h)===null&&V===n(m)&&(M?(v(k),k=-1):M=!0,ue(C,$-O))):(V.sortIndex=te,e(h,V),E||S||(E=!0,oe(H))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var de=y;return function(){var $=y;y=de;try{return V.apply(this,arguments)}finally{y=$}}}})(Iu)),Iu}var tm;function Uv(){return tm||(tm=1,Du.exports=Iv()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function Fv(){if(nm)return Nn;nm=1;var s=sf(),e=Uv();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function c(t,i){u(t,i),u(t+"Capture",i)}function u(t,i){for(a[t]=i,t=0;t<i.length;t++)r.add(i[t])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},g={};function y(t){return h.call(g,t)?!0:h.call(_,t)?!1:m.test(t)?g[t]=!0:(_[t]=!0,!1)}function S(t,i,o,l){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function E(t,i,o,l){if(i===null||typeof i>"u"||S(t,i,o,l))return!0;if(l)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(t,i,o,l,f,p,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=p,this.removeEmptyString=w}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){x[t]=new M(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];x[i]=new M(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){x[t]=new M(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){x[t]=new M(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){x[t]=new M(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){x[t]=new M(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){x[t]=new M(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){x[t]=new M(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){x[t]=new M(t,5,!1,t.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function L(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(v,L);x[i]=new M(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(v,L);x[i]=new M(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(v,L);x[i]=new M(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){x[t]=new M(t,1,!1,t.toLowerCase(),null,!1,!1)}),x.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){x[t]=new M(t,1,!1,t.toLowerCase(),null,!0,!0)});function P(t,i,o,l){var f=x.hasOwnProperty(i)?x[i]:null;(f!==null?f.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,f,l)&&(o=null),l||f===null?y(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):f.mustUseProperty?t[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,l=f.attributeNamespace,o===null?t.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,l?t.setAttributeNS(l,i,o):t.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),F=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),B=Symbol.for("react.context"),ne=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),fe=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),V=Symbol.iterator;function de(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var $=Object.assign,O;function te(t){if(O===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+t}var Le=!1;function K(t,i){if(!t||Le)return"";Le=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var l=ie}Reflect.construct(t,[],i)}else{try{i.call()}catch(ie){l=ie}t.call(i.prototype)}else{try{throw Error()}catch(ie){l=ie}t()}}catch(ie){if(ie&&l&&typeof ie.stack=="string"){for(var f=ie.stack.split(`
`),p=l.stack.split(`
`),w=f.length-1,U=p.length-1;1<=w&&0<=U&&f[w]!==p[U];)U--;for(;1<=w&&0<=U;w--,U--)if(f[w]!==p[U]){if(w!==1||U!==1)do if(w--,U--,0>U||f[w]!==p[U]){var z=`
`+f[w].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=w&&0<=U);break}}}finally{Le=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?te(t):""}function he(t){switch(t.tag){case 5:return te(t.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return t=K(t.type,!1),t;case 11:return t=K(t.type.render,!1),t;case 1:return t=K(t.type,!0),t;default:return""}}function Se(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case D:return"Fragment";case F:return"Portal";case b:return"Profiler";case k:return"StrictMode";case J:return"Suspense";case ce:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case B:return(t.displayName||"Context")+".Consumer";case T:return(t._context.displayName||"Context")+".Provider";case ne:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case fe:return i=t.displayName||null,i!==null?i:Se(t.type)||"Memo";case oe:i=t._payload,t=t._init;try{return Se(t(i))}catch{}}return null}function le(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Me(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Re(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function qe(t){var i=Re(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,p=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(w){l=""+w,p.call(this,w)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return l},setValue:function(w){l=""+w},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function wt(t){t._valueTracker||(t._valueTracker=qe(t))}function ct(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),l="";return t&&(l=Re(t)?t.checked?"true":"false":t.value),t=l,t!==o?(i.setValue(t),!0):!1}function Rt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function X(t,i){var o=i.checked;return $({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Xt(t,i){var o=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;o=Me(i.value!=null?i.value:o),t._wrapperState={initialChecked:l,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function at(t,i){i=i.checked,i!=null&&P(t,"checked",i,!1)}function ft(t,i){at(t,i);var o=Me(i.value),l=i.type;if(o!=null)l==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Tt(t,i.type,o):i.hasOwnProperty("defaultValue")&&Tt(t,i.type,Me(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ke(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Tt(t,i,o){(i!=="number"||Rt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Xe=Array.isArray;function N(t,i,o,l){if(t=t.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<t.length;o++)f=i.hasOwnProperty("$"+t[o].value),t[o].selected!==f&&(t[o].selected=f),f&&l&&(t[o].defaultSelected=!0)}else{for(o=""+Me(o),i=null,f=0;f<t.length;f++){if(t[f].value===o){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function A(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return $({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Q(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(Xe(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Me(o)}}function ve(t,i){var o=Me(i.value),l=Me(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),l!=null&&(t.defaultValue=""+l)}function _e(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function me(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Be(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?me(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Pe,Ie=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,l,f){MSApp.execUnsafeLocalFunction(function(){return t(i,o,l,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ot(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fe=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(t){Fe.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Ee[i]=Ee[t]})});function Ze(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Ee.hasOwnProperty(t)&&Ee[t]?(""+i).trim():i+"px"}function Je(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var l=o.indexOf("--")===0,f=Ze(o,i[o],l);o==="float"&&(o="cssFloat"),l?t.setProperty(o,f):t[o]=f}}var Oe=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ut(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function tt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var St=null;function W(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var be=null,ae=null,ge=null;function Ne(t){if(t=Mo(t)){if(typeof be!="function")throw Error(n(280));var i=t.stateNode;i&&(i=ya(i),be(t.stateNode,t.type,i))}}function pe(t){ae?ge?ge.push(t):ge=[t]:ae=t}function $e(){if(ae){var t=ae,i=ge;if(ge=ae=null,Ne(t),i)for(t=0;t<i.length;t++)Ne(i[t])}}function yt(t,i){return t(i)}function Ft(){}var mt=!1;function cn(t,i,o){if(mt)return t(i,o);mt=!0;try{return yt(t,i,o)}finally{mt=!1,(ae!==null||ge!==null)&&(Ft(),$e())}}function Kt(t,i){var o=t.stateNode;if(o===null)return null;var l=ya(o);if(l===null)return null;o=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var si=!1;if(d)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){si=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{si=!1}function bi(t,i,o,l,f,p,w,U,z){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(o,ie)}catch(ye){this.onError(ye)}}var Pi=!1,br=null,Pr=!1,Zi=null,ea={onError:function(t){Pi=!0,br=t}};function os(t,i,o,l,f,p,w,U,z){Pi=!1,br=null,bi.apply(ea,arguments)}function ta(t,i,o,l,f,p,w,U,z){if(os.apply(this,arguments),Pi){if(Pi){var ie=br;Pi=!1,br=null}else throw Error(n(198));Pr||(Pr=!0,Zi=ie)}}function xi(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function na(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function ia(t){if(xi(t)!==t)throw Error(n(188))}function Jl(t){var i=t.alternate;if(!i){if(i=xi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,l=i;;){var f=o.return;if(f===null)break;var p=f.alternate;if(p===null){if(l=f.return,l!==null){o=l;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===o)return ia(f),t;if(p===l)return ia(f),i;p=p.sibling}throw Error(n(188))}if(o.return!==l.return)o=f,l=p;else{for(var w=!1,U=f.child;U;){if(U===o){w=!0,o=f,l=p;break}if(U===l){w=!0,l=f,o=p;break}U=U.sibling}if(!w){for(U=p.child;U;){if(U===o){w=!0,o=p,l=f;break}if(U===l){w=!0,l=p,o=f;break}U=U.sibling}if(!w)throw Error(n(189))}}if(o.alternate!==l)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function R(t){return t=Jl(t),t!==null?Y(t):null}function Y(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=Y(t);if(i!==null)return i;t=t.sibling}return null}var re=e.unstable_scheduleCallback,se=e.unstable_cancelCallback,q=e.unstable_shouldYield,Ce=e.unstable_requestPaint,Te=e.unstable_now,Ge=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,nt=e.unstable_UserBlockingPriority,rt=e.unstable_NormalPriority,We=e.unstable_LowPriority,xt=e.unstable_IdlePriority,bt=null,vt=null;function fn(t){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(bt,t,void 0,(t.current.flags&128)===128)}catch{}}var lt=Math.clz32?Math.clz32:At,Ye=Math.log,oi=Math.LN2;function At(t){return t>>>=0,t===0?32:31-(Ye(t)/oi|0)|0}var hn=64,ai=4194304;function Zt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yi(t,i){var o=t.pendingLanes;if(o===0)return 0;var l=0,f=t.suspendedLanes,p=t.pingedLanes,w=o&268435455;if(w!==0){var U=w&~f;U!==0?l=Zt(U):(p&=w,p!==0&&(l=Zt(p)))}else w=o&~f,w!==0?l=Zt(w):p!==0&&(l=Zt(p));if(l===0)return 0;if(i!==0&&i!==l&&(i&f)===0&&(f=l&-l,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((l&4)!==0&&(l|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)o=31-lt(i),f=1<<o,l|=t[o],i&=~f;return l}function Ut(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qn(t,i){for(var o=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,p=t.pendingLanes;0<p;){var w=31-lt(p),U=1<<w,z=f[w];z===-1?((U&o)===0||(U&l)!==0)&&(f[w]=Ut(U,i)):z<=i&&(t.expiredLanes|=U),p&=~U}}function Li(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function yn(){var t=hn;return hn<<=1,(hn&4194240)===0&&(hn=64),t}function $n(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function An(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-lt(i),t[i]=o}function ra(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<o;){var f=31-lt(o),p=1<<f;i[f]=0,l[f]=-1,t[f]=-1,o&=~p}}function Ql(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var l=31-lt(o),f=1<<l;f&i|t[l]&i&&(t[l]|=i),o&=~f}}var Nt=0;function Rf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var bf,ec,Pf,Lf,Nf,tc=!1,sa=[],Ji=null,Qi=null,er=null,so=new Map,oo=new Map,tr=[],Qg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Df(t,i){switch(t){case"focusin":case"focusout":Ji=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":so.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":oo.delete(i.pointerId)}}function ao(t,i,o,l,f,p){return t===null||t.nativeEvent!==p?(t={blockedOn:i,domEventName:o,eventSystemFlags:l,nativeEvent:p,targetContainers:[f]},i!==null&&(i=Mo(i),i!==null&&ec(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function e0(t,i,o,l,f){switch(i){case"focusin":return Ji=ao(Ji,t,i,o,l,f),!0;case"dragenter":return Qi=ao(Qi,t,i,o,l,f),!0;case"mouseover":return er=ao(er,t,i,o,l,f),!0;case"pointerover":var p=f.pointerId;return so.set(p,ao(so.get(p)||null,t,i,o,l,f)),!0;case"gotpointercapture":return p=f.pointerId,oo.set(p,ao(oo.get(p)||null,t,i,o,l,f)),!0}return!1}function If(t){var i=Lr(t.target);if(i!==null){var o=xi(i);if(o!==null){if(i=o.tag,i===13){if(i=na(o),i!==null){t.blockedOn=i,Nf(t.priority,function(){Pf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oa(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=ic(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var l=new o.constructor(o.type,o);St=l,o.target.dispatchEvent(l),St=null}else return i=Mo(o),i!==null&&ec(i),t.blockedOn=o,!1;i.shift()}return!0}function Uf(t,i,o){oa(t)&&o.delete(i)}function t0(){tc=!1,Ji!==null&&oa(Ji)&&(Ji=null),Qi!==null&&oa(Qi)&&(Qi=null),er!==null&&oa(er)&&(er=null),so.forEach(Uf),oo.forEach(Uf)}function lo(t,i){t.blockedOn===i&&(t.blockedOn=null,tc||(tc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,t0)))}function co(t){function i(f){return lo(f,t)}if(0<sa.length){lo(sa[0],t);for(var o=1;o<sa.length;o++){var l=sa[o];l.blockedOn===t&&(l.blockedOn=null)}}for(Ji!==null&&lo(Ji,t),Qi!==null&&lo(Qi,t),er!==null&&lo(er,t),so.forEach(i),oo.forEach(i),o=0;o<tr.length;o++)l=tr[o],l.blockedOn===t&&(l.blockedOn=null);for(;0<tr.length&&(o=tr[0],o.blockedOn===null);)If(o),o.blockedOn===null&&tr.shift()}var as=C.ReactCurrentBatchConfig,aa=!0;function n0(t,i,o,l){var f=Nt,p=as.transition;as.transition=null;try{Nt=1,nc(t,i,o,l)}finally{Nt=f,as.transition=p}}function i0(t,i,o,l){var f=Nt,p=as.transition;as.transition=null;try{Nt=4,nc(t,i,o,l)}finally{Nt=f,as.transition=p}}function nc(t,i,o,l){if(aa){var f=ic(t,i,o,l);if(f===null)yc(t,i,l,la,o),Df(t,l);else if(e0(f,t,i,o,l))l.stopPropagation();else if(Df(t,l),i&4&&-1<Qg.indexOf(t)){for(;f!==null;){var p=Mo(f);if(p!==null&&bf(p),p=ic(t,i,o,l),p===null&&yc(t,i,l,la,o),p===f)break;f=p}f!==null&&l.stopPropagation()}else yc(t,i,l,null,o)}}var la=null;function ic(t,i,o,l){if(la=null,t=W(l),t=Lr(t),t!==null)if(i=xi(t),i===null)t=null;else if(o=i.tag,o===13){if(t=na(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return la=t,null}function Ff(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ge()){case Ve:return 1;case nt:return 4;case rt:case We:return 16;case xt:return 536870912;default:return 16}default:return 16}}var nr=null,rc=null,ca=null;function Of(){if(ca)return ca;var t,i=rc,o=i.length,l,f="value"in nr?nr.value:nr.textContent,p=f.length;for(t=0;t<o&&i[t]===f[t];t++);var w=o-t;for(l=1;l<=w&&i[o-l]===f[p-l];l++);return ca=f.slice(t,1<l?1-l:void 0)}function ua(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function da(){return!0}function kf(){return!1}function zn(t){function i(o,l,f,p,w){this._reactName=o,this._targetInst=f,this.type=l,this.nativeEvent=p,this.target=w,this.currentTarget=null;for(var U in t)t.hasOwnProperty(U)&&(o=t[U],this[U]=o?o(p):p[U]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?da:kf,this.isPropagationStopped=kf,this}return $(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=da)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=da)},persist:function(){},isPersistent:da}),i}var ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sc=zn(ls),uo=$({},ls,{view:0,detail:0}),r0=zn(uo),oc,ac,fo,fa=$({},uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fo&&(fo&&t.type==="mousemove"?(oc=t.screenX-fo.screenX,ac=t.screenY-fo.screenY):ac=oc=0,fo=t),oc)},movementY:function(t){return"movementY"in t?t.movementY:ac}}),Bf=zn(fa),s0=$({},fa,{dataTransfer:0}),o0=zn(s0),a0=$({},uo,{relatedTarget:0}),lc=zn(a0),l0=$({},ls,{animationName:0,elapsedTime:0,pseudoElement:0}),c0=zn(l0),u0=$({},ls,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),d0=zn(u0),f0=$({},ls,{data:0}),zf=zn(f0),h0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},p0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},m0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function g0(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=m0[t])?!!i[t]:!1}function cc(){return g0}var v0=$({},uo,{key:function(t){if(t.key){var i=h0[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ua(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?p0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cc,charCode:function(t){return t.type==="keypress"?ua(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ua(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_0=zn(v0),x0=$({},fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vf=zn(x0),y0=$({},uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cc}),S0=zn(y0),M0=$({},ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),E0=zn(M0),w0=$({},fa,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),T0=zn(w0),A0=[9,13,27,32],uc=d&&"CompositionEvent"in window,ho=null;d&&"documentMode"in document&&(ho=document.documentMode);var C0=d&&"TextEvent"in window&&!ho,Hf=d&&(!uc||ho&&8<ho&&11>=ho),Gf=" ",Wf=!1;function jf(t,i){switch(t){case"keyup":return A0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cs=!1;function R0(t,i){switch(t){case"compositionend":return Xf(i);case"keypress":return i.which!==32?null:(Wf=!0,Gf);case"textInput":return t=i.data,t===Gf&&Wf?null:t;default:return null}}function b0(t,i){if(cs)return t==="compositionend"||!uc&&jf(t,i)?(t=Of(),ca=rc=nr=null,cs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Hf&&i.locale!=="ko"?null:i.data;default:return null}}var P0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!P0[t.type]:i==="textarea"}function qf(t,i,o,l){pe(l),i=va(i,"onChange"),0<i.length&&(o=new sc("onChange","change",null,o,l),t.push({event:o,listeners:i}))}var po=null,mo=null;function L0(t){fh(t,0)}function ha(t){var i=ps(t);if(ct(i))return t}function N0(t,i){if(t==="change")return i}var $f=!1;if(d){var dc;if(d){var fc="oninput"in document;if(!fc){var Kf=document.createElement("div");Kf.setAttribute("oninput","return;"),fc=typeof Kf.oninput=="function"}dc=fc}else dc=!1;$f=dc&&(!document.documentMode||9<document.documentMode)}function Zf(){po&&(po.detachEvent("onpropertychange",Jf),mo=po=null)}function Jf(t){if(t.propertyName==="value"&&ha(mo)){var i=[];qf(i,mo,t,W(t)),cn(L0,i)}}function D0(t,i,o){t==="focusin"?(Zf(),po=i,mo=o,po.attachEvent("onpropertychange",Jf)):t==="focusout"&&Zf()}function I0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ha(mo)}function U0(t,i){if(t==="click")return ha(i)}function F0(t,i){if(t==="input"||t==="change")return ha(i)}function O0(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var li=typeof Object.is=="function"?Object.is:O0;function go(t,i){if(li(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),l=Object.keys(i);if(o.length!==l.length)return!1;for(l=0;l<o.length;l++){var f=o[l];if(!h.call(i,f)||!li(t[f],i[f]))return!1}return!0}function Qf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function eh(t,i){var o=Qf(t);t=0;for(var l;o;){if(o.nodeType===3){if(l=t+o.textContent.length,t<=i&&l>=i)return{node:o,offset:i-t};t=l}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Qf(o)}}function th(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?th(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function nh(){for(var t=window,i=Rt();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=Rt(t.document)}return i}function hc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function k0(t){var i=nh(),o=t.focusedElem,l=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&th(o.ownerDocument.documentElement,o)){if(l!==null&&hc(o)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=o.textContent.length,p=Math.min(l.start,f);l=l.end===void 0?p:Math.min(l.end,f),!t.extend&&p>l&&(f=l,l=p,p=f),f=eh(o,p);var w=eh(o,l);f&&w&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==w.node||t.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),p>l?(t.addRange(i),t.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var B0=d&&"documentMode"in document&&11>=document.documentMode,us=null,pc=null,vo=null,mc=!1;function ih(t,i,o){var l=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;mc||us==null||us!==Rt(l)||(l=us,"selectionStart"in l&&hc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),vo&&go(vo,l)||(vo=l,l=va(pc,"onSelect"),0<l.length&&(i=new sc("onSelect","select",null,i,o),t.push({event:i,listeners:l}),i.target=us)))}function pa(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var ds={animationend:pa("Animation","AnimationEnd"),animationiteration:pa("Animation","AnimationIteration"),animationstart:pa("Animation","AnimationStart"),transitionend:pa("Transition","TransitionEnd")},gc={},rh={};d&&(rh=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function ma(t){if(gc[t])return gc[t];if(!ds[t])return t;var i=ds[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in rh)return gc[t]=i[o];return t}var sh=ma("animationend"),oh=ma("animationiteration"),ah=ma("animationstart"),lh=ma("transitionend"),ch=new Map,uh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ir(t,i){ch.set(t,i),c(i,[t])}for(var vc=0;vc<uh.length;vc++){var _c=uh[vc],z0=_c.toLowerCase(),V0=_c[0].toUpperCase()+_c.slice(1);ir(z0,"on"+V0)}ir(sh,"onAnimationEnd"),ir(oh,"onAnimationIteration"),ir(ah,"onAnimationStart"),ir("dblclick","onDoubleClick"),ir("focusin","onFocus"),ir("focusout","onBlur"),ir(lh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),H0=new Set("cancel close invalid load scroll toggle".split(" ").concat(_o));function dh(t,i,o){var l=t.type||"unknown-event";t.currentTarget=o,ta(l,i,void 0,t),t.currentTarget=null}function fh(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var l=t[o],f=l.event;l=l.listeners;e:{var p=void 0;if(i)for(var w=l.length-1;0<=w;w--){var U=l[w],z=U.instance,ie=U.currentTarget;if(U=U.listener,z!==p&&f.isPropagationStopped())break e;dh(f,U,ie),p=z}else for(w=0;w<l.length;w++){if(U=l[w],z=U.instance,ie=U.currentTarget,U=U.listener,z!==p&&f.isPropagationStopped())break e;dh(f,U,ie),p=z}}}if(Pr)throw t=Zi,Pr=!1,Zi=null,t}function kt(t,i){var o=i[Ac];o===void 0&&(o=i[Ac]=new Set);var l=t+"__bubble";o.has(l)||(hh(i,t,2,!1),o.add(l))}function xc(t,i,o){var l=0;i&&(l|=4),hh(o,t,l,i)}var ga="_reactListening"+Math.random().toString(36).slice(2);function xo(t){if(!t[ga]){t[ga]=!0,r.forEach(function(o){o!=="selectionchange"&&(H0.has(o)||xc(o,!1,t),xc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ga]||(i[ga]=!0,xc("selectionchange",!1,i))}}function hh(t,i,o,l){switch(Ff(i)){case 1:var f=n0;break;case 4:f=i0;break;default:f=nc}o=f.bind(null,i,o,t),f=void 0,!si||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,o,{capture:!0,passive:f}):t.addEventListener(i,o,!0):f!==void 0?t.addEventListener(i,o,{passive:f}):t.addEventListener(i,o,!1)}function yc(t,i,o,l,f){var p=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var w=l.tag;if(w===3||w===4){var U=l.stateNode.containerInfo;if(U===f||U.nodeType===8&&U.parentNode===f)break;if(w===4)for(w=l.return;w!==null;){var z=w.tag;if((z===3||z===4)&&(z=w.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;w=w.return}for(;U!==null;){if(w=Lr(U),w===null)return;if(z=w.tag,z===5||z===6){l=p=w;continue e}U=U.parentNode}}l=l.return}cn(function(){var ie=p,ye=W(o),we=[];e:{var xe=ch.get(t);if(xe!==void 0){var Ue=sc,ze=t;switch(t){case"keypress":if(ua(o)===0)break e;case"keydown":case"keyup":Ue=_0;break;case"focusin":ze="focus",Ue=lc;break;case"focusout":ze="blur",Ue=lc;break;case"beforeblur":case"afterblur":Ue=lc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ue=Bf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ue=o0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ue=S0;break;case sh:case oh:case ah:Ue=c0;break;case lh:Ue=E0;break;case"scroll":Ue=r0;break;case"wheel":Ue=T0;break;case"copy":case"cut":case"paste":Ue=d0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ue=Vf}var He=(i&4)!==0,Yt=!He&&t==="scroll",Z=He?xe!==null?xe+"Capture":null:xe;He=[];for(var G=ie,ee;G!==null;){ee=G;var Ae=ee.stateNode;if(ee.tag===5&&Ae!==null&&(ee=Ae,Z!==null&&(Ae=Kt(G,Z),Ae!=null&&He.push(yo(G,Ae,ee)))),Yt)break;G=G.return}0<He.length&&(xe=new Ue(xe,ze,null,o,ye),we.push({event:xe,listeners:He}))}}if((i&7)===0){e:{if(xe=t==="mouseover"||t==="pointerover",Ue=t==="mouseout"||t==="pointerout",xe&&o!==St&&(ze=o.relatedTarget||o.fromElement)&&(Lr(ze)||ze[Ni]))break e;if((Ue||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,Ue?(ze=o.relatedTarget||o.toElement,Ue=ie,ze=ze?Lr(ze):null,ze!==null&&(Yt=xi(ze),ze!==Yt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ue=null,ze=ie),Ue!==ze)){if(He=Bf,Ae="onMouseLeave",Z="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(He=Vf,Ae="onPointerLeave",Z="onPointerEnter",G="pointer"),Yt=Ue==null?xe:ps(Ue),ee=ze==null?xe:ps(ze),xe=new He(Ae,G+"leave",Ue,o,ye),xe.target=Yt,xe.relatedTarget=ee,Ae=null,Lr(ye)===ie&&(He=new He(Z,G+"enter",ze,o,ye),He.target=ee,He.relatedTarget=Yt,Ae=He),Yt=Ae,Ue&&ze)t:{for(He=Ue,Z=ze,G=0,ee=He;ee;ee=fs(ee))G++;for(ee=0,Ae=Z;Ae;Ae=fs(Ae))ee++;for(;0<G-ee;)He=fs(He),G--;for(;0<ee-G;)Z=fs(Z),ee--;for(;G--;){if(He===Z||Z!==null&&He===Z.alternate)break t;He=fs(He),Z=fs(Z)}He=null}else He=null;Ue!==null&&ph(we,xe,Ue,He,!1),ze!==null&&Yt!==null&&ph(we,Yt,ze,He,!0)}}e:{if(xe=ie?ps(ie):window,Ue=xe.nodeName&&xe.nodeName.toLowerCase(),Ue==="select"||Ue==="input"&&xe.type==="file")var je=N0;else if(Yf(xe))if($f)je=F0;else{je=I0;var Qe=D0}else(Ue=xe.nodeName)&&Ue.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(je=U0);if(je&&(je=je(t,ie))){qf(we,je,o,ye);break e}Qe&&Qe(t,xe,ie),t==="focusout"&&(Qe=xe._wrapperState)&&Qe.controlled&&xe.type==="number"&&Tt(xe,"number",xe.value)}switch(Qe=ie?ps(ie):window,t){case"focusin":(Yf(Qe)||Qe.contentEditable==="true")&&(us=Qe,pc=ie,vo=null);break;case"focusout":vo=pc=us=null;break;case"mousedown":mc=!0;break;case"contextmenu":case"mouseup":case"dragend":mc=!1,ih(we,o,ye);break;case"selectionchange":if(B0)break;case"keydown":case"keyup":ih(we,o,ye)}var et;if(uc)e:{switch(t){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else cs?jf(t,o)&&(it="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(it="onCompositionStart");it&&(Hf&&o.locale!=="ko"&&(cs||it!=="onCompositionStart"?it==="onCompositionEnd"&&cs&&(et=Of()):(nr=ye,rc="value"in nr?nr.value:nr.textContent,cs=!0)),Qe=va(ie,it),0<Qe.length&&(it=new zf(it,t,null,o,ye),we.push({event:it,listeners:Qe}),et?it.data=et:(et=Xf(o),et!==null&&(it.data=et)))),(et=C0?R0(t,o):b0(t,o))&&(ie=va(ie,"onBeforeInput"),0<ie.length&&(ye=new zf("onBeforeInput","beforeinput",null,o,ye),we.push({event:ye,listeners:ie}),ye.data=et))}fh(we,i)})}function yo(t,i,o){return{instance:t,listener:i,currentTarget:o}}function va(t,i){for(var o=i+"Capture",l=[];t!==null;){var f=t,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=Kt(t,o),p!=null&&l.unshift(yo(t,p,f)),p=Kt(t,i),p!=null&&l.push(yo(t,p,f))),t=t.return}return l}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ph(t,i,o,l,f){for(var p=i._reactName,w=[];o!==null&&o!==l;){var U=o,z=U.alternate,ie=U.stateNode;if(z!==null&&z===l)break;U.tag===5&&ie!==null&&(U=ie,f?(z=Kt(o,p),z!=null&&w.unshift(yo(o,z,U))):f||(z=Kt(o,p),z!=null&&w.push(yo(o,z,U)))),o=o.return}w.length!==0&&t.push({event:i,listeners:w})}var G0=/\r\n?/g,W0=/\u0000|\uFFFD/g;function mh(t){return(typeof t=="string"?t:""+t).replace(G0,`
`).replace(W0,"")}function _a(t,i,o){if(i=mh(i),mh(t)!==i&&o)throw Error(n(425))}function xa(){}var Sc=null,Mc=null;function Ec(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var wc=typeof setTimeout=="function"?setTimeout:void 0,j0=typeof clearTimeout=="function"?clearTimeout:void 0,gh=typeof Promise=="function"?Promise:void 0,X0=typeof queueMicrotask=="function"?queueMicrotask:typeof gh<"u"?function(t){return gh.resolve(null).then(t).catch(Y0)}:wc;function Y0(t){setTimeout(function(){throw t})}function Tc(t,i){var o=i,l=0;do{var f=o.nextSibling;if(t.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(l===0){t.removeChild(f),co(i);return}l--}else o!=="$"&&o!=="$?"&&o!=="$!"||l++;o=f}while(o);co(i)}function rr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function vh(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var hs=Math.random().toString(36).slice(2),Si="__reactFiber$"+hs,So="__reactProps$"+hs,Ni="__reactContainer$"+hs,Ac="__reactEvents$"+hs,q0="__reactListeners$"+hs,$0="__reactHandles$"+hs;function Lr(t){var i=t[Si];if(i)return i;for(var o=t.parentNode;o;){if(i=o[Ni]||o[Si]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=vh(t);t!==null;){if(o=t[Si])return o;t=vh(t)}return i}t=o,o=t.parentNode}return null}function Mo(t){return t=t[Si]||t[Ni],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ps(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function ya(t){return t[So]||null}var Cc=[],ms=-1;function sr(t){return{current:t}}function Bt(t){0>ms||(t.current=Cc[ms],Cc[ms]=null,ms--)}function Ot(t,i){ms++,Cc[ms]=t.current,t.current=i}var or={},pn=sr(or),Cn=sr(!1),Nr=or;function gs(t,i){var o=t.type.contextTypes;if(!o)return or;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in o)f[p]=i[p];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function Rn(t){return t=t.childContextTypes,t!=null}function Sa(){Bt(Cn),Bt(pn)}function _h(t,i,o){if(pn.current!==or)throw Error(n(168));Ot(pn,i),Ot(Cn,o)}function xh(t,i,o){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return o;l=l.getChildContext();for(var f in l)if(!(f in i))throw Error(n(108,le(t)||"Unknown",f));return $({},o,l)}function Ma(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||or,Nr=pn.current,Ot(pn,t),Ot(Cn,Cn.current),!0}function yh(t,i,o){var l=t.stateNode;if(!l)throw Error(n(169));o?(t=xh(t,i,Nr),l.__reactInternalMemoizedMergedChildContext=t,Bt(Cn),Bt(pn),Ot(pn,t)):Bt(Cn),Ot(Cn,o)}var Di=null,Ea=!1,Rc=!1;function Sh(t){Di===null?Di=[t]:Di.push(t)}function K0(t){Ea=!0,Sh(t)}function ar(){if(!Rc&&Di!==null){Rc=!0;var t=0,i=Nt;try{var o=Di;for(Nt=1;t<o.length;t++){var l=o[t];do l=l(!0);while(l!==null)}Di=null,Ea=!1}catch(f){throw Di!==null&&(Di=Di.slice(t+1)),re(Ve,ar),f}finally{Nt=i,Rc=!1}}return null}var vs=[],_s=0,wa=null,Ta=0,Kn=[],Zn=0,Dr=null,Ii=1,Ui="";function Ir(t,i){vs[_s++]=Ta,vs[_s++]=wa,wa=t,Ta=i}function Mh(t,i,o){Kn[Zn++]=Ii,Kn[Zn++]=Ui,Kn[Zn++]=Dr,Dr=t;var l=Ii;t=Ui;var f=32-lt(l)-1;l&=~(1<<f),o+=1;var p=32-lt(i)+f;if(30<p){var w=f-f%5;p=(l&(1<<w)-1).toString(32),l>>=w,f-=w,Ii=1<<32-lt(i)+f|o<<f|l,Ui=p+t}else Ii=1<<p|o<<f|l,Ui=t}function bc(t){t.return!==null&&(Ir(t,1),Mh(t,1,0))}function Pc(t){for(;t===wa;)wa=vs[--_s],vs[_s]=null,Ta=vs[--_s],vs[_s]=null;for(;t===Dr;)Dr=Kn[--Zn],Kn[Zn]=null,Ui=Kn[--Zn],Kn[Zn]=null,Ii=Kn[--Zn],Kn[Zn]=null}var Vn=null,Hn=null,Vt=!1,ci=null;function Eh(t,i){var o=ti(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function wh(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Vn=t,Hn=rr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Vn=t,Hn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Dr!==null?{id:Ii,overflow:Ui}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ti(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,Vn=t,Hn=null,!0):!1;default:return!1}}function Lc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Nc(t){if(Vt){var i=Hn;if(i){var o=i;if(!wh(t,i)){if(Lc(t))throw Error(n(418));i=rr(o.nextSibling);var l=Vn;i&&wh(t,i)?Eh(l,o):(t.flags=t.flags&-4097|2,Vt=!1,Vn=t)}}else{if(Lc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Vt=!1,Vn=t}}}function Th(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Vn=t}function Aa(t){if(t!==Vn)return!1;if(!Vt)return Th(t),Vt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!Ec(t.type,t.memoizedProps)),i&&(i=Hn)){if(Lc(t))throw Ah(),Error(n(418));for(;i;)Eh(t,i),i=rr(i.nextSibling)}if(Th(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){Hn=rr(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}Hn=null}}else Hn=Vn?rr(t.stateNode.nextSibling):null;return!0}function Ah(){for(var t=Hn;t;)t=rr(t.nextSibling)}function xs(){Hn=Vn=null,Vt=!1}function Dc(t){ci===null?ci=[t]:ci.push(t)}var Z0=C.ReactCurrentBatchConfig;function Eo(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var l=o.stateNode}if(!l)throw Error(n(147,t));var f=l,p=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(w){var U=f.refs;w===null?delete U[p]:U[p]=w},i._stringRef=p,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function Ca(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function Ch(t){var i=t._init;return i(t._payload)}function Rh(t){function i(Z,G){if(t){var ee=Z.deletions;ee===null?(Z.deletions=[G],Z.flags|=16):ee.push(G)}}function o(Z,G){if(!t)return null;for(;G!==null;)i(Z,G),G=G.sibling;return null}function l(Z,G){for(Z=new Map;G!==null;)G.key!==null?Z.set(G.key,G):Z.set(G.index,G),G=G.sibling;return Z}function f(Z,G){return Z=mr(Z,G),Z.index=0,Z.sibling=null,Z}function p(Z,G,ee){return Z.index=ee,t?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<G?(Z.flags|=2,G):ee):(Z.flags|=2,G)):(Z.flags|=1048576,G)}function w(Z){return t&&Z.alternate===null&&(Z.flags|=2),Z}function U(Z,G,ee,Ae){return G===null||G.tag!==6?(G=wu(ee,Z.mode,Ae),G.return=Z,G):(G=f(G,ee),G.return=Z,G)}function z(Z,G,ee,Ae){var je=ee.type;return je===D?ye(Z,G,ee.props.children,Ae,ee.key):G!==null&&(G.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===oe&&Ch(je)===G.type)?(Ae=f(G,ee.props),Ae.ref=Eo(Z,G,ee),Ae.return=Z,Ae):(Ae=Za(ee.type,ee.key,ee.props,null,Z.mode,Ae),Ae.ref=Eo(Z,G,ee),Ae.return=Z,Ae)}function ie(Z,G,ee,Ae){return G===null||G.tag!==4||G.stateNode.containerInfo!==ee.containerInfo||G.stateNode.implementation!==ee.implementation?(G=Tu(ee,Z.mode,Ae),G.return=Z,G):(G=f(G,ee.children||[]),G.return=Z,G)}function ye(Z,G,ee,Ae,je){return G===null||G.tag!==7?(G=Hr(ee,Z.mode,Ae,je),G.return=Z,G):(G=f(G,ee),G.return=Z,G)}function we(Z,G,ee){if(typeof G=="string"&&G!==""||typeof G=="number")return G=wu(""+G,Z.mode,ee),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case H:return ee=Za(G.type,G.key,G.props,null,Z.mode,ee),ee.ref=Eo(Z,null,G),ee.return=Z,ee;case F:return G=Tu(G,Z.mode,ee),G.return=Z,G;case oe:var Ae=G._init;return we(Z,Ae(G._payload),ee)}if(Xe(G)||de(G))return G=Hr(G,Z.mode,ee,null),G.return=Z,G;Ca(Z,G)}return null}function xe(Z,G,ee,Ae){var je=G!==null?G.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return je!==null?null:U(Z,G,""+ee,Ae);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case H:return ee.key===je?z(Z,G,ee,Ae):null;case F:return ee.key===je?ie(Z,G,ee,Ae):null;case oe:return je=ee._init,xe(Z,G,je(ee._payload),Ae)}if(Xe(ee)||de(ee))return je!==null?null:ye(Z,G,ee,Ae,null);Ca(Z,ee)}return null}function Ue(Z,G,ee,Ae,je){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(ee)||null,U(G,Z,""+Ae,je);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case H:return Z=Z.get(Ae.key===null?ee:Ae.key)||null,z(G,Z,Ae,je);case F:return Z=Z.get(Ae.key===null?ee:Ae.key)||null,ie(G,Z,Ae,je);case oe:var Qe=Ae._init;return Ue(Z,G,ee,Qe(Ae._payload),je)}if(Xe(Ae)||de(Ae))return Z=Z.get(ee)||null,ye(G,Z,Ae,je,null);Ca(G,Ae)}return null}function ze(Z,G,ee,Ae){for(var je=null,Qe=null,et=G,it=G=0,on=null;et!==null&&it<ee.length;it++){et.index>it?(on=et,et=null):on=et.sibling;var Ct=xe(Z,et,ee[it],Ae);if(Ct===null){et===null&&(et=on);break}t&&et&&Ct.alternate===null&&i(Z,et),G=p(Ct,G,it),Qe===null?je=Ct:Qe.sibling=Ct,Qe=Ct,et=on}if(it===ee.length)return o(Z,et),Vt&&Ir(Z,it),je;if(et===null){for(;it<ee.length;it++)et=we(Z,ee[it],Ae),et!==null&&(G=p(et,G,it),Qe===null?je=et:Qe.sibling=et,Qe=et);return Vt&&Ir(Z,it),je}for(et=l(Z,et);it<ee.length;it++)on=Ue(et,Z,it,ee[it],Ae),on!==null&&(t&&on.alternate!==null&&et.delete(on.key===null?it:on.key),G=p(on,G,it),Qe===null?je=on:Qe.sibling=on,Qe=on);return t&&et.forEach(function(gr){return i(Z,gr)}),Vt&&Ir(Z,it),je}function He(Z,G,ee,Ae){var je=de(ee);if(typeof je!="function")throw Error(n(150));if(ee=je.call(ee),ee==null)throw Error(n(151));for(var Qe=je=null,et=G,it=G=0,on=null,Ct=ee.next();et!==null&&!Ct.done;it++,Ct=ee.next()){et.index>it?(on=et,et=null):on=et.sibling;var gr=xe(Z,et,Ct.value,Ae);if(gr===null){et===null&&(et=on);break}t&&et&&gr.alternate===null&&i(Z,et),G=p(gr,G,it),Qe===null?je=gr:Qe.sibling=gr,Qe=gr,et=on}if(Ct.done)return o(Z,et),Vt&&Ir(Z,it),je;if(et===null){for(;!Ct.done;it++,Ct=ee.next())Ct=we(Z,Ct.value,Ae),Ct!==null&&(G=p(Ct,G,it),Qe===null?je=Ct:Qe.sibling=Ct,Qe=Ct);return Vt&&Ir(Z,it),je}for(et=l(Z,et);!Ct.done;it++,Ct=ee.next())Ct=Ue(et,Z,it,Ct.value,Ae),Ct!==null&&(t&&Ct.alternate!==null&&et.delete(Ct.key===null?it:Ct.key),G=p(Ct,G,it),Qe===null?je=Ct:Qe.sibling=Ct,Qe=Ct);return t&&et.forEach(function(Pv){return i(Z,Pv)}),Vt&&Ir(Z,it),je}function Yt(Z,G,ee,Ae){if(typeof ee=="object"&&ee!==null&&ee.type===D&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case H:e:{for(var je=ee.key,Qe=G;Qe!==null;){if(Qe.key===je){if(je=ee.type,je===D){if(Qe.tag===7){o(Z,Qe.sibling),G=f(Qe,ee.props.children),G.return=Z,Z=G;break e}}else if(Qe.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===oe&&Ch(je)===Qe.type){o(Z,Qe.sibling),G=f(Qe,ee.props),G.ref=Eo(Z,Qe,ee),G.return=Z,Z=G;break e}o(Z,Qe);break}else i(Z,Qe);Qe=Qe.sibling}ee.type===D?(G=Hr(ee.props.children,Z.mode,Ae,ee.key),G.return=Z,Z=G):(Ae=Za(ee.type,ee.key,ee.props,null,Z.mode,Ae),Ae.ref=Eo(Z,G,ee),Ae.return=Z,Z=Ae)}return w(Z);case F:e:{for(Qe=ee.key;G!==null;){if(G.key===Qe)if(G.tag===4&&G.stateNode.containerInfo===ee.containerInfo&&G.stateNode.implementation===ee.implementation){o(Z,G.sibling),G=f(G,ee.children||[]),G.return=Z,Z=G;break e}else{o(Z,G);break}else i(Z,G);G=G.sibling}G=Tu(ee,Z.mode,Ae),G.return=Z,Z=G}return w(Z);case oe:return Qe=ee._init,Yt(Z,G,Qe(ee._payload),Ae)}if(Xe(ee))return ze(Z,G,ee,Ae);if(de(ee))return He(Z,G,ee,Ae);Ca(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,G!==null&&G.tag===6?(o(Z,G.sibling),G=f(G,ee),G.return=Z,Z=G):(o(Z,G),G=wu(ee,Z.mode,Ae),G.return=Z,Z=G),w(Z)):o(Z,G)}return Yt}var ys=Rh(!0),bh=Rh(!1),Ra=sr(null),ba=null,Ss=null,Ic=null;function Uc(){Ic=Ss=ba=null}function Fc(t){var i=Ra.current;Bt(Ra),t._currentValue=i}function Oc(t,i,o){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===o)break;t=t.return}}function Ms(t,i){ba=t,Ic=Ss=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(bn=!0),t.firstContext=null)}function Jn(t){var i=t._currentValue;if(Ic!==t)if(t={context:t,memoizedValue:i,next:null},Ss===null){if(ba===null)throw Error(n(308));Ss=t,ba.dependencies={lanes:0,firstContext:t}}else Ss=Ss.next=t;return i}var Ur=null;function kc(t){Ur===null?Ur=[t]:Ur.push(t)}function Ph(t,i,o,l){var f=i.interleaved;return f===null?(o.next=o,kc(i)):(o.next=f.next,f.next=o),i.interleaved=o,Fi(t,l)}function Fi(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var lr=!1;function Bc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Oi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function cr(t,i,o){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Mt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,Fi(t,o)}return f=l.interleaved,f===null?(i.next=i,kc(l)):(i.next=f.next,f.next=i),l.interleaved=i,Fi(t,o)}function Pa(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,o|=l,i.lanes=o,Ql(t,o)}}function Nh(t,i){var o=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,o===l)){var f=null,p=null;if(o=o.firstBaseUpdate,o!==null){do{var w={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};p===null?f=p=w:p=p.next=w,o=o.next}while(o!==null);p===null?f=p=i:p=p.next=i}else f=p=i;o={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:l.shared,effects:l.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function La(t,i,o,l){var f=t.updateQueue;lr=!1;var p=f.firstBaseUpdate,w=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var z=U,ie=z.next;z.next=null,w===null?p=ie:w.next=ie,w=z;var ye=t.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==w&&(U===null?ye.firstBaseUpdate=ie:U.next=ie,ye.lastBaseUpdate=z))}if(p!==null){var we=f.baseState;w=0,ye=ie=z=null,U=p;do{var xe=U.lane,Ue=U.eventTime;if((l&xe)===xe){ye!==null&&(ye=ye.next={eventTime:Ue,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var ze=t,He=U;switch(xe=i,Ue=o,He.tag){case 1:if(ze=He.payload,typeof ze=="function"){we=ze.call(Ue,we,xe);break e}we=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=He.payload,xe=typeof ze=="function"?ze.call(Ue,we,xe):ze,xe==null)break e;we=$({},we,xe);break e;case 2:lr=!0}}U.callback!==null&&U.lane!==0&&(t.flags|=64,xe=f.effects,xe===null?f.effects=[U]:xe.push(U))}else Ue={eventTime:Ue,lane:xe,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(ie=ye=Ue,z=we):ye=ye.next=Ue,w|=xe;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;xe=U,U=xe.next,xe.next=null,f.lastBaseUpdate=xe,f.shared.pending=null}}while(!0);if(ye===null&&(z=we),f.baseState=z,f.firstBaseUpdate=ie,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do w|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);kr|=w,t.lanes=w,t.memoizedState=we}}function Dh(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],f=l.callback;if(f!==null){if(l.callback=null,l=o,typeof f!="function")throw Error(n(191,f));f.call(l)}}}var wo={},Mi=sr(wo),To=sr(wo),Ao=sr(wo);function Fr(t){if(t===wo)throw Error(n(174));return t}function zc(t,i){switch(Ot(Ao,i),Ot(To,t),Ot(Mi,wo),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Be(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Be(i,t)}Bt(Mi),Ot(Mi,i)}function Es(){Bt(Mi),Bt(To),Bt(Ao)}function Ih(t){Fr(Ao.current);var i=Fr(Mi.current),o=Be(i,t.type);i!==o&&(Ot(To,t),Ot(Mi,o))}function Vc(t){To.current===t&&(Bt(Mi),Bt(To))}var Gt=sr(0);function Na(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Hc=[];function Gc(){for(var t=0;t<Hc.length;t++)Hc[t]._workInProgressVersionPrimary=null;Hc.length=0}var Da=C.ReactCurrentDispatcher,Wc=C.ReactCurrentBatchConfig,Or=0,Wt=null,Jt=null,rn=null,Ia=!1,Co=!1,Ro=0,J0=0;function mn(){throw Error(n(321))}function jc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!li(t[o],i[o]))return!1;return!0}function Xc(t,i,o,l,f,p){if(Or=p,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Da.current=t===null||t.memoizedState===null?nv:iv,t=o(l,f),Co){p=0;do{if(Co=!1,Ro=0,25<=p)throw Error(n(301));p+=1,rn=Jt=null,i.updateQueue=null,Da.current=rv,t=o(l,f)}while(Co)}if(Da.current=Oa,i=Jt!==null&&Jt.next!==null,Or=0,rn=Jt=Wt=null,Ia=!1,i)throw Error(n(300));return t}function Yc(){var t=Ro!==0;return Ro=0,t}function Ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Wt.memoizedState=rn=t:rn=rn.next=t,rn}function Qn(){if(Jt===null){var t=Wt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var i=rn===null?Wt.memoizedState:rn.next;if(i!==null)rn=i,Jt=t;else{if(t===null)throw Error(n(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},rn===null?Wt.memoizedState=rn=t:rn=rn.next=t}return rn}function bo(t,i){return typeof i=="function"?i(t):i}function qc(t){var i=Qn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var l=Jt,f=l.baseQueue,p=o.pending;if(p!==null){if(f!==null){var w=f.next;f.next=p.next,p.next=w}l.baseQueue=f=p,o.pending=null}if(f!==null){p=f.next,l=l.baseState;var U=w=null,z=null,ie=p;do{var ye=ie.lane;if((Or&ye)===ye)z!==null&&(z=z.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),l=ie.hasEagerState?ie.eagerState:t(l,ie.action);else{var we={lane:ye,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};z===null?(U=z=we,w=l):z=z.next=we,Wt.lanes|=ye,kr|=ye}ie=ie.next}while(ie!==null&&ie!==p);z===null?w=l:z.next=U,li(l,i.memoizedState)||(bn=!0),i.memoizedState=l,i.baseState=w,i.baseQueue=z,o.lastRenderedState=l}if(t=o.interleaved,t!==null){f=t;do p=f.lane,Wt.lanes|=p,kr|=p,f=f.next;while(f!==t)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function $c(t){var i=Qn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var l=o.dispatch,f=o.pending,p=i.memoizedState;if(f!==null){o.pending=null;var w=f=f.next;do p=t(p,w.action),w=w.next;while(w!==f);li(p,i.memoizedState)||(bn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),o.lastRenderedState=p}return[p,l]}function Uh(){}function Fh(t,i){var o=Wt,l=Qn(),f=i(),p=!li(l.memoizedState,f);if(p&&(l.memoizedState=f,bn=!0),l=l.queue,Kc(Bh.bind(null,o,l,t),[t]),l.getSnapshot!==i||p||rn!==null&&rn.memoizedState.tag&1){if(o.flags|=2048,Po(9,kh.bind(null,o,l,f,i),void 0,null),sn===null)throw Error(n(349));(Or&30)!==0||Oh(o,i,f)}return f}function Oh(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function kh(t,i,o,l){i.value=o,i.getSnapshot=l,zh(i)&&Vh(t)}function Bh(t,i,o){return o(function(){zh(i)&&Vh(t)})}function zh(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!li(t,o)}catch{return!0}}function Vh(t){var i=Fi(t,1);i!==null&&hi(i,t,1,-1)}function Hh(t){var i=Ei();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bo,lastRenderedState:t},i.queue=t,t=t.dispatch=tv.bind(null,Wt,t),[i.memoizedState,t]}function Po(t,i,o,l){return t={tag:t,create:i,destroy:o,deps:l,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(l=o.next,o.next=t,t.next=l,i.lastEffect=t)),t}function Gh(){return Qn().memoizedState}function Ua(t,i,o,l){var f=Ei();Wt.flags|=t,f.memoizedState=Po(1|i,o,void 0,l===void 0?null:l)}function Fa(t,i,o,l){var f=Qn();l=l===void 0?null:l;var p=void 0;if(Jt!==null){var w=Jt.memoizedState;if(p=w.destroy,l!==null&&jc(l,w.deps)){f.memoizedState=Po(i,o,p,l);return}}Wt.flags|=t,f.memoizedState=Po(1|i,o,p,l)}function Wh(t,i){return Ua(8390656,8,t,i)}function Kc(t,i){return Fa(2048,8,t,i)}function jh(t,i){return Fa(4,2,t,i)}function Xh(t,i){return Fa(4,4,t,i)}function Yh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function qh(t,i,o){return o=o!=null?o.concat([t]):null,Fa(4,4,Yh.bind(null,i,t),o)}function Zc(){}function $h(t,i){var o=Qn();i=i===void 0?null:i;var l=o.memoizedState;return l!==null&&i!==null&&jc(i,l[1])?l[0]:(o.memoizedState=[t,i],t)}function Kh(t,i){var o=Qn();i=i===void 0?null:i;var l=o.memoizedState;return l!==null&&i!==null&&jc(i,l[1])?l[0]:(t=t(),o.memoizedState=[t,i],t)}function Zh(t,i,o){return(Or&21)===0?(t.baseState&&(t.baseState=!1,bn=!0),t.memoizedState=o):(li(o,i)||(o=yn(),Wt.lanes|=o,kr|=o,t.baseState=!0),i)}function Q0(t,i){var o=Nt;Nt=o!==0&&4>o?o:4,t(!0);var l=Wc.transition;Wc.transition={};try{t(!1),i()}finally{Nt=o,Wc.transition=l}}function Jh(){return Qn().memoizedState}function ev(t,i,o){var l=hr(t);if(o={lane:l,action:o,hasEagerState:!1,eagerState:null,next:null},Qh(t))ep(i,o);else if(o=Ph(t,i,o,l),o!==null){var f=Mn();hi(o,t,l,f),tp(o,i,l)}}function tv(t,i,o){var l=hr(t),f={lane:l,action:o,hasEagerState:!1,eagerState:null,next:null};if(Qh(t))ep(i,f);else{var p=t.alternate;if(t.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var w=i.lastRenderedState,U=p(w,o);if(f.hasEagerState=!0,f.eagerState=U,li(U,w)){var z=i.interleaved;z===null?(f.next=f,kc(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}o=Ph(t,i,f,l),o!==null&&(f=Mn(),hi(o,t,l,f),tp(o,i,l))}}function Qh(t){var i=t.alternate;return t===Wt||i!==null&&i===Wt}function ep(t,i){Co=Ia=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function tp(t,i,o){if((o&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,o|=l,i.lanes=o,Ql(t,o)}}var Oa={readContext:Jn,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},nv={readContext:Jn,useCallback:function(t,i){return Ei().memoizedState=[t,i===void 0?null:i],t},useContext:Jn,useEffect:Wh,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Ua(4194308,4,Yh.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Ua(4194308,4,t,i)},useInsertionEffect:function(t,i){return Ua(4,2,t,i)},useMemo:function(t,i){var o=Ei();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var l=Ei();return i=o!==void 0?o(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=ev.bind(null,Wt,t),[l.memoizedState,t]},useRef:function(t){var i=Ei();return t={current:t},i.memoizedState=t},useState:Hh,useDebugValue:Zc,useDeferredValue:function(t){return Ei().memoizedState=t},useTransition:function(){var t=Hh(!1),i=t[0];return t=Q0.bind(null,t[1]),Ei().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var l=Wt,f=Ei();if(Vt){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),sn===null)throw Error(n(349));(Or&30)!==0||Oh(l,i,o)}f.memoizedState=o;var p={value:o,getSnapshot:i};return f.queue=p,Wh(Bh.bind(null,l,p,t),[t]),l.flags|=2048,Po(9,kh.bind(null,l,p,o,i),void 0,null),o},useId:function(){var t=Ei(),i=sn.identifierPrefix;if(Vt){var o=Ui,l=Ii;o=(l&~(1<<32-lt(l)-1)).toString(32)+o,i=":"+i+"R"+o,o=Ro++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=J0++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},iv={readContext:Jn,useCallback:$h,useContext:Jn,useEffect:Kc,useImperativeHandle:qh,useInsertionEffect:jh,useLayoutEffect:Xh,useMemo:Kh,useReducer:qc,useRef:Gh,useState:function(){return qc(bo)},useDebugValue:Zc,useDeferredValue:function(t){var i=Qn();return Zh(i,Jt.memoizedState,t)},useTransition:function(){var t=qc(bo)[0],i=Qn().memoizedState;return[t,i]},useMutableSource:Uh,useSyncExternalStore:Fh,useId:Jh,unstable_isNewReconciler:!1},rv={readContext:Jn,useCallback:$h,useContext:Jn,useEffect:Kc,useImperativeHandle:qh,useInsertionEffect:jh,useLayoutEffect:Xh,useMemo:Kh,useReducer:$c,useRef:Gh,useState:function(){return $c(bo)},useDebugValue:Zc,useDeferredValue:function(t){var i=Qn();return Jt===null?i.memoizedState=t:Zh(i,Jt.memoizedState,t)},useTransition:function(){var t=$c(bo)[0],i=Qn().memoizedState;return[t,i]},useMutableSource:Uh,useSyncExternalStore:Fh,useId:Jh,unstable_isNewReconciler:!1};function ui(t,i){if(t&&t.defaultProps){i=$({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Jc(t,i,o,l){i=t.memoizedState,o=o(l,i),o=o==null?i:$({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var ka={isMounted:function(t){return(t=t._reactInternals)?xi(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var l=Mn(),f=hr(t),p=Oi(l,f);p.payload=i,o!=null&&(p.callback=o),i=cr(t,p,f),i!==null&&(hi(i,t,f,l),Pa(i,t,f))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var l=Mn(),f=hr(t),p=Oi(l,f);p.tag=1,p.payload=i,o!=null&&(p.callback=o),i=cr(t,p,f),i!==null&&(hi(i,t,f,l),Pa(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=Mn(),l=hr(t),f=Oi(o,l);f.tag=2,i!=null&&(f.callback=i),i=cr(t,f,l),i!==null&&(hi(i,t,l,o),Pa(i,t,l))}};function np(t,i,o,l,f,p,w){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,p,w):i.prototype&&i.prototype.isPureReactComponent?!go(o,l)||!go(f,p):!0}function ip(t,i,o){var l=!1,f=or,p=i.contextType;return typeof p=="object"&&p!==null?p=Jn(p):(f=Rn(i)?Nr:pn.current,l=i.contextTypes,p=(l=l!=null)?gs(t,f):or),i=new i(o,p),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ka,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=p),i}function rp(t,i,o,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,l),i.state!==t&&ka.enqueueReplaceState(i,i.state,null)}function Qc(t,i,o,l){var f=t.stateNode;f.props=o,f.state=t.memoizedState,f.refs={},Bc(t);var p=i.contextType;typeof p=="object"&&p!==null?f.context=Jn(p):(p=Rn(i)?Nr:pn.current,f.context=gs(t,p)),f.state=t.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Jc(t,i,p,o),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&ka.enqueueReplaceState(f,f.state,null),La(t,o,f,l),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function ws(t,i){try{var o="",l=i;do o+=he(l),l=l.return;while(l);var f=o}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:t,source:i,stack:f,digest:null}}function eu(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function tu(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var sv=typeof WeakMap=="function"?WeakMap:Map;function sp(t,i,o){o=Oi(-1,o),o.tag=3,o.payload={element:null};var l=i.value;return o.callback=function(){ja||(ja=!0,gu=l),tu(t,i)},o}function op(t,i,o){o=Oi(-1,o),o.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var f=i.value;o.payload=function(){return l(f)},o.callback=function(){tu(t,i)}}var p=t.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(o.callback=function(){tu(t,i),typeof l!="function"&&(dr===null?dr=new Set([this]):dr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),o}function ap(t,i,o){var l=t.pingCache;if(l===null){l=t.pingCache=new sv;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(o)||(f.add(o),t=xv.bind(null,t,i,o),i.then(t,t))}function lp(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function cp(t,i,o,l,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Oi(-1,1),i.tag=2,cr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var ov=C.ReactCurrentOwner,bn=!1;function Sn(t,i,o,l){i.child=t===null?bh(i,null,o,l):ys(i,t.child,o,l)}function up(t,i,o,l,f){o=o.render;var p=i.ref;return Ms(i,f),l=Xc(t,i,o,l,p,f),o=Yc(),t!==null&&!bn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,ki(t,i,f)):(Vt&&o&&bc(i),i.flags|=1,Sn(t,i,l,f),i.child)}function dp(t,i,o,l,f){if(t===null){var p=o.type;return typeof p=="function"&&!Eu(p)&&p.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=p,fp(t,i,p,l,f)):(t=Za(o.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(p=t.child,(t.lanes&f)===0){var w=p.memoizedProps;if(o=o.compare,o=o!==null?o:go,o(w,l)&&t.ref===i.ref)return ki(t,i,f)}return i.flags|=1,t=mr(p,l),t.ref=i.ref,t.return=i,i.child=t}function fp(t,i,o,l,f){if(t!==null){var p=t.memoizedProps;if(go(p,l)&&t.ref===i.ref)if(bn=!1,i.pendingProps=l=p,(t.lanes&f)!==0)(t.flags&131072)!==0&&(bn=!0);else return i.lanes=t.lanes,ki(t,i,f)}return nu(t,i,o,l,f)}function hp(t,i,o){var l=i.pendingProps,f=l.children,p=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(As,Gn),Gn|=o;else{if((o&1073741824)===0)return t=p!==null?p.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Ot(As,Gn),Gn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=p!==null?p.baseLanes:o,Ot(As,Gn),Gn|=l}else p!==null?(l=p.baseLanes|o,i.memoizedState=null):l=o,Ot(As,Gn),Gn|=l;return Sn(t,i,f,o),i.child}function pp(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function nu(t,i,o,l,f){var p=Rn(o)?Nr:pn.current;return p=gs(i,p),Ms(i,f),o=Xc(t,i,o,l,p,f),l=Yc(),t!==null&&!bn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,ki(t,i,f)):(Vt&&l&&bc(i),i.flags|=1,Sn(t,i,o,f),i.child)}function mp(t,i,o,l,f){if(Rn(o)){var p=!0;Ma(i)}else p=!1;if(Ms(i,f),i.stateNode===null)za(t,i),ip(i,o,l),Qc(i,o,l,f),l=!0;else if(t===null){var w=i.stateNode,U=i.memoizedProps;w.props=U;var z=w.context,ie=o.contextType;typeof ie=="object"&&ie!==null?ie=Jn(ie):(ie=Rn(o)?Nr:pn.current,ie=gs(i,ie));var ye=o.getDerivedStateFromProps,we=typeof ye=="function"||typeof w.getSnapshotBeforeUpdate=="function";we||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==l||z!==ie)&&rp(i,w,l,ie),lr=!1;var xe=i.memoizedState;w.state=xe,La(i,l,w,f),z=i.memoizedState,U!==l||xe!==z||Cn.current||lr?(typeof ye=="function"&&(Jc(i,o,ye,l),z=i.memoizedState),(U=lr||np(i,o,U,l,xe,z,ie))?(we||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=z),w.props=l,w.state=z,w.context=ie,l=U):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{w=i.stateNode,Lh(t,i),U=i.memoizedProps,ie=i.type===i.elementType?U:ui(i.type,U),w.props=ie,we=i.pendingProps,xe=w.context,z=o.contextType,typeof z=="object"&&z!==null?z=Jn(z):(z=Rn(o)?Nr:pn.current,z=gs(i,z));var Ue=o.getDerivedStateFromProps;(ye=typeof Ue=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==we||xe!==z)&&rp(i,w,l,z),lr=!1,xe=i.memoizedState,w.state=xe,La(i,l,w,f);var ze=i.memoizedState;U!==we||xe!==ze||Cn.current||lr?(typeof Ue=="function"&&(Jc(i,o,Ue,l),ze=i.memoizedState),(ie=lr||np(i,o,ie,l,xe,ze,z)||!1)?(ye||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(l,ze,z),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(l,ze,z)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||U===t.memoizedProps&&xe===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===t.memoizedProps&&xe===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ze),w.props=l,w.state=ze,w.context=z,l=ie):(typeof w.componentDidUpdate!="function"||U===t.memoizedProps&&xe===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===t.memoizedProps&&xe===t.memoizedState||(i.flags|=1024),l=!1)}return iu(t,i,o,l,p,f)}function iu(t,i,o,l,f,p){pp(t,i);var w=(i.flags&128)!==0;if(!l&&!w)return f&&yh(i,o,!1),ki(t,i,p);l=i.stateNode,ov.current=i;var U=w&&typeof o.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&w?(i.child=ys(i,t.child,null,p),i.child=ys(i,null,U,p)):Sn(t,i,U,p),i.memoizedState=l.state,f&&yh(i,o,!0),i.child}function gp(t){var i=t.stateNode;i.pendingContext?_h(t,i.pendingContext,i.pendingContext!==i.context):i.context&&_h(t,i.context,!1),zc(t,i.containerInfo)}function vp(t,i,o,l,f){return xs(),Dc(f),i.flags|=256,Sn(t,i,o,l),i.child}var ru={dehydrated:null,treeContext:null,retryLane:0};function su(t){return{baseLanes:t,cachePool:null,transitions:null}}function _p(t,i,o){var l=i.pendingProps,f=Gt.current,p=!1,w=(i.flags&128)!==0,U;if((U=w)||(U=t!==null&&t.memoizedState===null?!1:(f&2)!==0),U?(p=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Ot(Gt,f&1),t===null)return Nc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=l.children,t=l.fallback,p?(l=i.mode,p=i.child,w={mode:"hidden",children:w},(l&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=w):p=Ja(w,l,0,null),t=Hr(t,l,o,null),p.return=i,t.return=i,p.sibling=t,i.child=p,i.child.memoizedState=su(o),i.memoizedState=ru,t):ou(i,w));if(f=t.memoizedState,f!==null&&(U=f.dehydrated,U!==null))return av(t,i,w,l,U,f,o);if(p){p=l.fallback,w=i.mode,f=t.child,U=f.sibling;var z={mode:"hidden",children:l.children};return(w&1)===0&&i.child!==f?(l=i.child,l.childLanes=0,l.pendingProps=z,i.deletions=null):(l=mr(f,z),l.subtreeFlags=f.subtreeFlags&14680064),U!==null?p=mr(U,p):(p=Hr(p,w,o,null),p.flags|=2),p.return=i,l.return=i,l.sibling=p,i.child=l,l=p,p=i.child,w=t.child.memoizedState,w=w===null?su(o):{baseLanes:w.baseLanes|o,cachePool:null,transitions:w.transitions},p.memoizedState=w,p.childLanes=t.childLanes&~o,i.memoizedState=ru,l}return p=t.child,t=p.sibling,l=mr(p,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=o),l.return=i,l.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=l,i.memoizedState=null,l}function ou(t,i){return i=Ja({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Ba(t,i,o,l){return l!==null&&Dc(l),ys(i,t.child,null,o),t=ou(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function av(t,i,o,l,f,p,w){if(o)return i.flags&256?(i.flags&=-257,l=eu(Error(n(422))),Ba(t,i,w,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(p=l.fallback,f=i.mode,l=Ja({mode:"visible",children:l.children},f,0,null),p=Hr(p,f,w,null),p.flags|=2,l.return=i,p.return=i,l.sibling=p,i.child=l,(i.mode&1)!==0&&ys(i,t.child,null,w),i.child.memoizedState=su(w),i.memoizedState=ru,p);if((i.mode&1)===0)return Ba(t,i,w,null);if(f.data==="$!"){if(l=f.nextSibling&&f.nextSibling.dataset,l)var U=l.dgst;return l=U,p=Error(n(419)),l=eu(p,l,void 0),Ba(t,i,w,l)}if(U=(w&t.childLanes)!==0,bn||U){if(l=sn,l!==null){switch(w&-w){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(l.suspendedLanes|w))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Fi(t,f),hi(l,t,f,-1))}return Mu(),l=eu(Error(n(421))),Ba(t,i,w,l)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=yv.bind(null,t),f._reactRetry=i,null):(t=p.treeContext,Hn=rr(f.nextSibling),Vn=i,Vt=!0,ci=null,t!==null&&(Kn[Zn++]=Ii,Kn[Zn++]=Ui,Kn[Zn++]=Dr,Ii=t.id,Ui=t.overflow,Dr=i),i=ou(i,l.children),i.flags|=4096,i)}function xp(t,i,o){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Oc(t.return,i,o)}function au(t,i,o,l,f){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:o,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=l,p.tail=o,p.tailMode=f)}function yp(t,i,o){var l=i.pendingProps,f=l.revealOrder,p=l.tail;if(Sn(t,i,l.children,o),l=Gt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&xp(t,o,i);else if(t.tag===19)xp(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Ot(Gt,l),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)t=o.alternate,t!==null&&Na(t)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),au(i,!1,f,o,p);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Na(t)===null){i.child=f;break}t=f.sibling,f.sibling=o,o=f,f=t}au(i,!0,o,null,p);break;case"together":au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function za(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function ki(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),kr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=mr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=mr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function lv(t,i,o){switch(i.tag){case 3:gp(i),xs();break;case 5:Ih(i);break;case 1:Rn(i.type)&&Ma(i);break;case 4:zc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,f=i.memoizedProps.value;Ot(Ra,l._currentValue),l._currentValue=f;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ot(Gt,Gt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?_p(t,i,o):(Ot(Gt,Gt.current&1),t=ki(t,i,o),t!==null?t.sibling:null);Ot(Gt,Gt.current&1);break;case 19:if(l=(o&i.childLanes)!==0,(t.flags&128)!==0){if(l)return yp(t,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ot(Gt,Gt.current),l)break;return null;case 22:case 23:return i.lanes=0,hp(t,i,o)}return ki(t,i,o)}var Sp,lu,Mp,Ep;Sp=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},lu=function(){},Mp=function(t,i,o,l){var f=t.memoizedProps;if(f!==l){t=i.stateNode,Fr(Mi.current);var p=null;switch(o){case"input":f=X(t,f),l=X(t,l),p=[];break;case"select":f=$({},f,{value:void 0}),l=$({},l,{value:void 0}),p=[];break;case"textarea":f=A(t,f),l=A(t,l),p=[];break;default:typeof f.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=xa)}ut(o,l);var w;o=null;for(ie in f)if(!l.hasOwnProperty(ie)&&f.hasOwnProperty(ie)&&f[ie]!=null)if(ie==="style"){var U=f[ie];for(w in U)U.hasOwnProperty(w)&&(o||(o={}),o[w]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(a.hasOwnProperty(ie)?p||(p=[]):(p=p||[]).push(ie,null));for(ie in l){var z=l[ie];if(U=f!=null?f[ie]:void 0,l.hasOwnProperty(ie)&&z!==U&&(z!=null||U!=null))if(ie==="style")if(U){for(w in U)!U.hasOwnProperty(w)||z&&z.hasOwnProperty(w)||(o||(o={}),o[w]="");for(w in z)z.hasOwnProperty(w)&&U[w]!==z[w]&&(o||(o={}),o[w]=z[w])}else o||(p||(p=[]),p.push(ie,o)),o=z;else ie==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,U=U?U.__html:void 0,z!=null&&U!==z&&(p=p||[]).push(ie,z)):ie==="children"?typeof z!="string"&&typeof z!="number"||(p=p||[]).push(ie,""+z):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(a.hasOwnProperty(ie)?(z!=null&&ie==="onScroll"&&kt("scroll",t),p||U===z||(p=[])):(p=p||[]).push(ie,z))}o&&(p=p||[]).push("style",o);var ie=p;(i.updateQueue=ie)&&(i.flags|=4)}},Ep=function(t,i,o,l){o!==l&&(i.flags|=4)};function Lo(t,i){if(!Vt)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var l=null;o!==null;)o.alternate!==null&&(l=o),o=o.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function gn(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,l=0;if(i)for(var f=t.child;f!==null;)o|=f.lanes|f.childLanes,l|=f.subtreeFlags&14680064,l|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)o|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=o,i}function cv(t,i,o){var l=i.pendingProps;switch(Pc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(i),null;case 1:return Rn(i.type)&&Sa(),gn(i),null;case 3:return l=i.stateNode,Es(),Bt(Cn),Bt(pn),Gc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(Aa(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ci!==null&&(xu(ci),ci=null))),lu(t,i),gn(i),null;case 5:Vc(i);var f=Fr(Ao.current);if(o=i.type,t!==null&&i.stateNode!=null)Mp(t,i,o,l,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return gn(i),null}if(t=Fr(Mi.current),Aa(i)){l=i.stateNode,o=i.type;var p=i.memoizedProps;switch(l[Si]=i,l[So]=p,t=(i.mode&1)!==0,o){case"dialog":kt("cancel",l),kt("close",l);break;case"iframe":case"object":case"embed":kt("load",l);break;case"video":case"audio":for(f=0;f<_o.length;f++)kt(_o[f],l);break;case"source":kt("error",l);break;case"img":case"image":case"link":kt("error",l),kt("load",l);break;case"details":kt("toggle",l);break;case"input":Xt(l,p),kt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!p.multiple},kt("invalid",l);break;case"textarea":Q(l,p),kt("invalid",l)}ut(o,p),f=null;for(var w in p)if(p.hasOwnProperty(w)){var U=p[w];w==="children"?typeof U=="string"?l.textContent!==U&&(p.suppressHydrationWarning!==!0&&_a(l.textContent,U,t),f=["children",U]):typeof U=="number"&&l.textContent!==""+U&&(p.suppressHydrationWarning!==!0&&_a(l.textContent,U,t),f=["children",""+U]):a.hasOwnProperty(w)&&U!=null&&w==="onScroll"&&kt("scroll",l)}switch(o){case"input":wt(l),Ke(l,p,!0);break;case"textarea":wt(l),_e(l);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(l.onclick=xa)}l=f,i.updateQueue=l,l!==null&&(i.flags|=4)}else{w=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=me(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=w.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=w.createElement(o,{is:l.is}):(t=w.createElement(o),o==="select"&&(w=t,l.multiple?w.multiple=!0:l.size&&(w.size=l.size))):t=w.createElementNS(t,o),t[Si]=i,t[So]=l,Sp(t,i,!1,!1),i.stateNode=t;e:{switch(w=tt(o,l),o){case"dialog":kt("cancel",t),kt("close",t),f=l;break;case"iframe":case"object":case"embed":kt("load",t),f=l;break;case"video":case"audio":for(f=0;f<_o.length;f++)kt(_o[f],t);f=l;break;case"source":kt("error",t),f=l;break;case"img":case"image":case"link":kt("error",t),kt("load",t),f=l;break;case"details":kt("toggle",t),f=l;break;case"input":Xt(t,l),f=X(t,l),kt("invalid",t);break;case"option":f=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},f=$({},l,{value:void 0}),kt("invalid",t);break;case"textarea":Q(t,l),f=A(t,l),kt("invalid",t);break;default:f=l}ut(o,f),U=f;for(p in U)if(U.hasOwnProperty(p)){var z=U[p];p==="style"?Je(t,z):p==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ie(t,z)):p==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&ot(t,z):typeof z=="number"&&ot(t,""+z):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(a.hasOwnProperty(p)?z!=null&&p==="onScroll"&&kt("scroll",t):z!=null&&P(t,p,z,w))}switch(o){case"input":wt(t),Ke(t,l,!1);break;case"textarea":wt(t),_e(t);break;case"option":l.value!=null&&t.setAttribute("value",""+Me(l.value));break;case"select":t.multiple=!!l.multiple,p=l.value,p!=null?N(t,!!l.multiple,p,!1):l.defaultValue!=null&&N(t,!!l.multiple,l.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=xa)}switch(o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return gn(i),null;case 6:if(t&&i.stateNode!=null)Ep(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(o=Fr(Ao.current),Fr(Mi.current),Aa(i)){if(l=i.stateNode,o=i.memoizedProps,l[Si]=i,(p=l.nodeValue!==o)&&(t=Vn,t!==null))switch(t.tag){case 3:_a(l.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&_a(l.nodeValue,o,(t.mode&1)!==0)}p&&(i.flags|=4)}else l=(o.nodeType===9?o:o.ownerDocument).createTextNode(l),l[Si]=i,i.stateNode=l}return gn(i),null;case 13:if(Bt(Gt),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Vt&&Hn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ah(),xs(),i.flags|=98560,p=!1;else if(p=Aa(i),l!==null&&l.dehydrated!==null){if(t===null){if(!p)throw Error(n(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(n(317));p[Si]=i}else xs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gn(i),p=!1}else ci!==null&&(xu(ci),ci=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Gt.current&1)!==0?Qt===0&&(Qt=3):Mu())),i.updateQueue!==null&&(i.flags|=4),gn(i),null);case 4:return Es(),lu(t,i),t===null&&xo(i.stateNode.containerInfo),gn(i),null;case 10:return Fc(i.type._context),gn(i),null;case 17:return Rn(i.type)&&Sa(),gn(i),null;case 19:if(Bt(Gt),p=i.memoizedState,p===null)return gn(i),null;if(l=(i.flags&128)!==0,w=p.rendering,w===null)if(l)Lo(p,!1);else{if(Qt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(w=Na(t),w!==null){for(i.flags|=128,Lo(p,!1),l=w.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=o,o=i.child;o!==null;)p=o,t=l,p.flags&=14680066,w=p.alternate,w===null?(p.childLanes=0,p.lanes=t,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=w.childLanes,p.lanes=w.lanes,p.child=w.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=w.memoizedProps,p.memoizedState=w.memoizedState,p.updateQueue=w.updateQueue,p.type=w.type,t=w.dependencies,p.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Ot(Gt,Gt.current&1|2),i.child}t=t.sibling}p.tail!==null&&Te()>Cs&&(i.flags|=128,l=!0,Lo(p,!1),i.lanes=4194304)}else{if(!l)if(t=Na(w),t!==null){if(i.flags|=128,l=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Lo(p,!0),p.tail===null&&p.tailMode==="hidden"&&!w.alternate&&!Vt)return gn(i),null}else 2*Te()-p.renderingStartTime>Cs&&o!==1073741824&&(i.flags|=128,l=!0,Lo(p,!1),i.lanes=4194304);p.isBackwards?(w.sibling=i.child,i.child=w):(o=p.last,o!==null?o.sibling=w:i.child=w,p.last=w)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=Te(),i.sibling=null,o=Gt.current,Ot(Gt,l?o&1|2:o&1),i):(gn(i),null);case 22:case 23:return Su(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(Gn&1073741824)!==0&&(gn(i),i.subtreeFlags&6&&(i.flags|=8192)):gn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function uv(t,i){switch(Pc(i),i.tag){case 1:return Rn(i.type)&&Sa(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Es(),Bt(Cn),Bt(pn),Gc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Vc(i),null;case 13:if(Bt(Gt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));xs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Bt(Gt),null;case 4:return Es(),null;case 10:return Fc(i.type._context),null;case 22:case 23:return Su(),null;case 24:return null;default:return null}}var Va=!1,vn=!1,dv=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Ts(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(l){jt(t,i,l)}else o.current=null}function cu(t,i,o){try{o()}catch(l){jt(t,i,l)}}var wp=!1;function fv(t,i){if(Sc=aa,t=nh(),hc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var l=o.getSelection&&o.getSelection();if(l&&l.rangeCount!==0){o=l.anchorNode;var f=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{o.nodeType,p.nodeType}catch{o=null;break e}var w=0,U=-1,z=-1,ie=0,ye=0,we=t,xe=null;t:for(;;){for(var Ue;we!==o||f!==0&&we.nodeType!==3||(U=w+f),we!==p||l!==0&&we.nodeType!==3||(z=w+l),we.nodeType===3&&(w+=we.nodeValue.length),(Ue=we.firstChild)!==null;)xe=we,we=Ue;for(;;){if(we===t)break t;if(xe===o&&++ie===f&&(U=w),xe===p&&++ye===l&&(z=w),(Ue=we.nextSibling)!==null)break;we=xe,xe=we.parentNode}we=Ue}o=U===-1||z===-1?null:{start:U,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(Mc={focusedElem:t,selectionRange:o},aa=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var He=ze.memoizedProps,Yt=ze.memoizedState,Z=i.stateNode,G=Z.getSnapshotBeforeUpdate(i.elementType===i.type?He:ui(i.type,He),Yt);Z.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ae){jt(i,i.return,Ae)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return ze=wp,wp=!1,ze}function No(t,i,o){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var f=l=l.next;do{if((f.tag&t)===t){var p=f.destroy;f.destroy=void 0,p!==void 0&&cu(i,o,p)}f=f.next}while(f!==l)}}function Ha(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var l=o.create;o.destroy=l()}o=o.next}while(o!==i)}}function uu(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function Tp(t){var i=t.alternate;i!==null&&(t.alternate=null,Tp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Si],delete i[So],delete i[Ac],delete i[q0],delete i[$0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Ap(t){return t.tag===5||t.tag===3||t.tag===4}function Cp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Ap(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function du(t,i,o){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=xa));else if(l!==4&&(t=t.child,t!==null))for(du(t,i,o),t=t.sibling;t!==null;)du(t,i,o),t=t.sibling}function fu(t,i,o){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(fu(t,i,o),t=t.sibling;t!==null;)fu(t,i,o),t=t.sibling}var un=null,di=!1;function ur(t,i,o){for(o=o.child;o!==null;)Rp(t,i,o),o=o.sibling}function Rp(t,i,o){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(bt,o)}catch{}switch(o.tag){case 5:vn||Ts(o,i);case 6:var l=un,f=di;un=null,ur(t,i,o),un=l,di=f,un!==null&&(di?(t=un,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):un.removeChild(o.stateNode));break;case 18:un!==null&&(di?(t=un,o=o.stateNode,t.nodeType===8?Tc(t.parentNode,o):t.nodeType===1&&Tc(t,o),co(t)):Tc(un,o.stateNode));break;case 4:l=un,f=di,un=o.stateNode.containerInfo,di=!0,ur(t,i,o),un=l,di=f;break;case 0:case 11:case 14:case 15:if(!vn&&(l=o.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){f=l=l.next;do{var p=f,w=p.destroy;p=p.tag,w!==void 0&&((p&2)!==0||(p&4)!==0)&&cu(o,i,w),f=f.next}while(f!==l)}ur(t,i,o);break;case 1:if(!vn&&(Ts(o,i),l=o.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=o.memoizedProps,l.state=o.memoizedState,l.componentWillUnmount()}catch(U){jt(o,i,U)}ur(t,i,o);break;case 21:ur(t,i,o);break;case 22:o.mode&1?(vn=(l=vn)||o.memoizedState!==null,ur(t,i,o),vn=l):ur(t,i,o);break;default:ur(t,i,o)}}function bp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new dv),i.forEach(function(l){var f=Sv.bind(null,t,l);o.has(l)||(o.add(l),l.then(f,f))})}}function fi(t,i){var o=i.deletions;if(o!==null)for(var l=0;l<o.length;l++){var f=o[l];try{var p=t,w=i,U=w;e:for(;U!==null;){switch(U.tag){case 5:un=U.stateNode,di=!1;break e;case 3:un=U.stateNode.containerInfo,di=!0;break e;case 4:un=U.stateNode.containerInfo,di=!0;break e}U=U.return}if(un===null)throw Error(n(160));Rp(p,w,f),un=null,di=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(ie){jt(f,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Pp(i,t),i=i.sibling}function Pp(t,i){var o=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(fi(i,t),wi(t),l&4){try{No(3,t,t.return),Ha(3,t)}catch(He){jt(t,t.return,He)}try{No(5,t,t.return)}catch(He){jt(t,t.return,He)}}break;case 1:fi(i,t),wi(t),l&512&&o!==null&&Ts(o,o.return);break;case 5:if(fi(i,t),wi(t),l&512&&o!==null&&Ts(o,o.return),t.flags&32){var f=t.stateNode;try{ot(f,"")}catch(He){jt(t,t.return,He)}}if(l&4&&(f=t.stateNode,f!=null)){var p=t.memoizedProps,w=o!==null?o.memoizedProps:p,U=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{U==="input"&&p.type==="radio"&&p.name!=null&&at(f,p),tt(U,w);var ie=tt(U,p);for(w=0;w<z.length;w+=2){var ye=z[w],we=z[w+1];ye==="style"?Je(f,we):ye==="dangerouslySetInnerHTML"?Ie(f,we):ye==="children"?ot(f,we):P(f,ye,we,ie)}switch(U){case"input":ft(f,p);break;case"textarea":ve(f,p);break;case"select":var xe=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Ue=p.value;Ue!=null?N(f,!!p.multiple,Ue,!1):xe!==!!p.multiple&&(p.defaultValue!=null?N(f,!!p.multiple,p.defaultValue,!0):N(f,!!p.multiple,p.multiple?[]:"",!1))}f[So]=p}catch(He){jt(t,t.return,He)}}break;case 6:if(fi(i,t),wi(t),l&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,p=t.memoizedProps;try{f.nodeValue=p}catch(He){jt(t,t.return,He)}}break;case 3:if(fi(i,t),wi(t),l&4&&o!==null&&o.memoizedState.isDehydrated)try{co(i.containerInfo)}catch(He){jt(t,t.return,He)}break;case 4:fi(i,t),wi(t);break;case 13:fi(i,t),wi(t),f=t.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(mu=Te())),l&4&&bp(t);break;case 22:if(ye=o!==null&&o.memoizedState!==null,t.mode&1?(vn=(ie=vn)||ye,fi(i,t),vn=ie):fi(i,t),wi(t),l&8192){if(ie=t.memoizedState!==null,(t.stateNode.isHidden=ie)&&!ye&&(t.mode&1)!==0)for(ke=t,ye=t.child;ye!==null;){for(we=ke=ye;ke!==null;){switch(xe=ke,Ue=xe.child,xe.tag){case 0:case 11:case 14:case 15:No(4,xe,xe.return);break;case 1:Ts(xe,xe.return);var ze=xe.stateNode;if(typeof ze.componentWillUnmount=="function"){l=xe,o=xe.return;try{i=l,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(He){jt(l,o,He)}}break;case 5:Ts(xe,xe.return);break;case 22:if(xe.memoizedState!==null){Dp(we);continue}}Ue!==null?(Ue.return=xe,ke=Ue):Dp(we)}ye=ye.sibling}e:for(ye=null,we=t;;){if(we.tag===5){if(ye===null){ye=we;try{f=we.stateNode,ie?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(U=we.stateNode,z=we.memoizedProps.style,w=z!=null&&z.hasOwnProperty("display")?z.display:null,U.style.display=Ze("display",w))}catch(He){jt(t,t.return,He)}}}else if(we.tag===6){if(ye===null)try{we.stateNode.nodeValue=ie?"":we.memoizedProps}catch(He){jt(t,t.return,He)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===t)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===t)break e;for(;we.sibling===null;){if(we.return===null||we.return===t)break e;ye===we&&(ye=null),we=we.return}ye===we&&(ye=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:fi(i,t),wi(t),l&4&&bp(t);break;case 21:break;default:fi(i,t),wi(t)}}function wi(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(Ap(o)){var l=o;break e}o=o.return}throw Error(n(160))}switch(l.tag){case 5:var f=l.stateNode;l.flags&32&&(ot(f,""),l.flags&=-33);var p=Cp(t);fu(t,p,f);break;case 3:case 4:var w=l.stateNode.containerInfo,U=Cp(t);du(t,U,w);break;default:throw Error(n(161))}}catch(z){jt(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function hv(t,i,o){ke=t,Lp(t)}function Lp(t,i,o){for(var l=(t.mode&1)!==0;ke!==null;){var f=ke,p=f.child;if(f.tag===22&&l){var w=f.memoizedState!==null||Va;if(!w){var U=f.alternate,z=U!==null&&U.memoizedState!==null||vn;U=Va;var ie=vn;if(Va=w,(vn=z)&&!ie)for(ke=f;ke!==null;)w=ke,z=w.child,w.tag===22&&w.memoizedState!==null?Ip(f):z!==null?(z.return=w,ke=z):Ip(f);for(;p!==null;)ke=p,Lp(p),p=p.sibling;ke=f,Va=U,vn=ie}Np(t)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,ke=p):Np(t)}}function Np(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||Ha(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!vn)if(o===null)l.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:ui(i.type,o.memoizedProps);l.componentDidUpdate(f,o.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Dh(i,p,l);break;case 3:var w=i.updateQueue;if(w!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Dh(i,w,o)}break;case 5:var U=i.stateNode;if(o===null&&i.flags&4){o=U;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var ye=ie.memoizedState;if(ye!==null){var we=ye.dehydrated;we!==null&&co(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}vn||i.flags&512&&uu(i)}catch(xe){jt(i,i.return,xe)}}if(i===t){ke=null;break}if(o=i.sibling,o!==null){o.return=i.return,ke=o;break}ke=i.return}}function Dp(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var o=i.sibling;if(o!==null){o.return=i.return,ke=o;break}ke=i.return}}function Ip(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Ha(4,i)}catch(z){jt(i,o,z)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var f=i.return;try{l.componentDidMount()}catch(z){jt(i,f,z)}}var p=i.return;try{uu(i)}catch(z){jt(i,p,z)}break;case 5:var w=i.return;try{uu(i)}catch(z){jt(i,w,z)}}}catch(z){jt(i,i.return,z)}if(i===t){ke=null;break}var U=i.sibling;if(U!==null){U.return=i.return,ke=U;break}ke=i.return}}var pv=Math.ceil,Ga=C.ReactCurrentDispatcher,hu=C.ReactCurrentOwner,ei=C.ReactCurrentBatchConfig,Mt=0,sn=null,qt=null,dn=0,Gn=0,As=sr(0),Qt=0,Do=null,kr=0,Wa=0,pu=0,Io=null,Pn=null,mu=0,Cs=1/0,Bi=null,ja=!1,gu=null,dr=null,Xa=!1,fr=null,Ya=0,Uo=0,vu=null,qa=-1,$a=0;function Mn(){return(Mt&6)!==0?Te():qa!==-1?qa:qa=Te()}function hr(t){return(t.mode&1)===0?1:(Mt&2)!==0&&dn!==0?dn&-dn:Z0.transition!==null?($a===0&&($a=yn()),$a):(t=Nt,t!==0||(t=window.event,t=t===void 0?16:Ff(t.type)),t)}function hi(t,i,o,l){if(50<Uo)throw Uo=0,vu=null,Error(n(185));An(t,o,l),((Mt&2)===0||t!==sn)&&(t===sn&&((Mt&2)===0&&(Wa|=o),Qt===4&&pr(t,dn)),Ln(t,l),o===1&&Mt===0&&(i.mode&1)===0&&(Cs=Te()+500,Ea&&ar()))}function Ln(t,i){var o=t.callbackNode;qn(t,i);var l=yi(t,t===sn?dn:0);if(l===0)o!==null&&se(o),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(o!=null&&se(o),i===1)t.tag===0?K0(Fp.bind(null,t)):Sh(Fp.bind(null,t)),X0(function(){(Mt&6)===0&&ar()}),o=null;else{switch(Rf(l)){case 1:o=Ve;break;case 4:o=nt;break;case 16:o=rt;break;case 536870912:o=xt;break;default:o=rt}o=Wp(o,Up.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function Up(t,i){if(qa=-1,$a=0,(Mt&6)!==0)throw Error(n(327));var o=t.callbackNode;if(Rs()&&t.callbackNode!==o)return null;var l=yi(t,t===sn?dn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Ka(t,l);else{i=l;var f=Mt;Mt|=2;var p=kp();(sn!==t||dn!==i)&&(Bi=null,Cs=Te()+500,zr(t,i));do try{vv();break}catch(U){Op(t,U)}while(!0);Uc(),Ga.current=p,Mt=f,qt!==null?i=0:(sn=null,dn=0,i=Qt)}if(i!==0){if(i===2&&(f=Li(t),f!==0&&(l=f,i=_u(t,f))),i===1)throw o=Do,zr(t,0),pr(t,l),Ln(t,Te()),o;if(i===6)pr(t,l);else{if(f=t.current.alternate,(l&30)===0&&!mv(f)&&(i=Ka(t,l),i===2&&(p=Li(t),p!==0&&(l=p,i=_u(t,p))),i===1))throw o=Do,zr(t,0),pr(t,l),Ln(t,Te()),o;switch(t.finishedWork=f,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Vr(t,Pn,Bi);break;case 3:if(pr(t,l),(l&130023424)===l&&(i=mu+500-Te(),10<i)){if(yi(t,0)!==0)break;if(f=t.suspendedLanes,(f&l)!==l){Mn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=wc(Vr.bind(null,t,Pn,Bi),i);break}Vr(t,Pn,Bi);break;case 4:if(pr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,f=-1;0<l;){var w=31-lt(l);p=1<<w,w=i[w],w>f&&(f=w),l&=~p}if(l=f,l=Te()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*pv(l/1960))-l,10<l){t.timeoutHandle=wc(Vr.bind(null,t,Pn,Bi),l);break}Vr(t,Pn,Bi);break;case 5:Vr(t,Pn,Bi);break;default:throw Error(n(329))}}}return Ln(t,Te()),t.callbackNode===o?Up.bind(null,t):null}function _u(t,i){var o=Io;return t.current.memoizedState.isDehydrated&&(zr(t,i).flags|=256),t=Ka(t,i),t!==2&&(i=Pn,Pn=o,i!==null&&xu(i)),t}function xu(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function mv(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var l=0;l<o.length;l++){var f=o[l],p=f.getSnapshot;f=f.value;try{if(!li(p(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function pr(t,i){for(i&=~pu,i&=~Wa,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-lt(i),l=1<<o;t[o]=-1,i&=~l}}function Fp(t){if((Mt&6)!==0)throw Error(n(327));Rs();var i=yi(t,0);if((i&1)===0)return Ln(t,Te()),null;var o=Ka(t,i);if(t.tag!==0&&o===2){var l=Li(t);l!==0&&(i=l,o=_u(t,l))}if(o===1)throw o=Do,zr(t,0),pr(t,i),Ln(t,Te()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Vr(t,Pn,Bi),Ln(t,Te()),null}function yu(t,i){var o=Mt;Mt|=1;try{return t(i)}finally{Mt=o,Mt===0&&(Cs=Te()+500,Ea&&ar())}}function Br(t){fr!==null&&fr.tag===0&&(Mt&6)===0&&Rs();var i=Mt;Mt|=1;var o=ei.transition,l=Nt;try{if(ei.transition=null,Nt=1,t)return t()}finally{Nt=l,ei.transition=o,Mt=i,(Mt&6)===0&&ar()}}function Su(){Gn=As.current,Bt(As)}function zr(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,j0(o)),qt!==null)for(o=qt.return;o!==null;){var l=o;switch(Pc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&Sa();break;case 3:Es(),Bt(Cn),Bt(pn),Gc();break;case 5:Vc(l);break;case 4:Es();break;case 13:Bt(Gt);break;case 19:Bt(Gt);break;case 10:Fc(l.type._context);break;case 22:case 23:Su()}o=o.return}if(sn=t,qt=t=mr(t.current,null),dn=Gn=i,Qt=0,Do=null,pu=Wa=kr=0,Pn=Io=null,Ur!==null){for(i=0;i<Ur.length;i++)if(o=Ur[i],l=o.interleaved,l!==null){o.interleaved=null;var f=l.next,p=o.pending;if(p!==null){var w=p.next;p.next=f,l.next=w}o.pending=l}Ur=null}return t}function Op(t,i){do{var o=qt;try{if(Uc(),Da.current=Oa,Ia){for(var l=Wt.memoizedState;l!==null;){var f=l.queue;f!==null&&(f.pending=null),l=l.next}Ia=!1}if(Or=0,rn=Jt=Wt=null,Co=!1,Ro=0,hu.current=null,o===null||o.return===null){Qt=1,Do=i,qt=null;break}e:{var p=t,w=o.return,U=o,z=i;if(i=dn,U.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ie=z,ye=U,we=ye.tag;if((ye.mode&1)===0&&(we===0||we===11||we===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ue=lp(w);if(Ue!==null){Ue.flags&=-257,cp(Ue,w,U,p,i),Ue.mode&1&&ap(p,ie,i),i=Ue,z=ie;var ze=i.updateQueue;if(ze===null){var He=new Set;He.add(z),i.updateQueue=He}else ze.add(z);break e}else{if((i&1)===0){ap(p,ie,i),Mu();break e}z=Error(n(426))}}else if(Vt&&U.mode&1){var Yt=lp(w);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),cp(Yt,w,U,p,i),Dc(ws(z,U));break e}}p=z=ws(z,U),Qt!==4&&(Qt=2),Io===null?Io=[p]:Io.push(p),p=w;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var Z=sp(p,z,i);Nh(p,Z);break e;case 1:U=z;var G=p.type,ee=p.stateNode;if((p.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(dr===null||!dr.has(ee)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=op(p,U,i);Nh(p,Ae);break e}}p=p.return}while(p!==null)}zp(o)}catch(je){i=je,qt===o&&o!==null&&(qt=o=o.return);continue}break}while(!0)}function kp(){var t=Ga.current;return Ga.current=Oa,t===null?Oa:t}function Mu(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),sn===null||(kr&268435455)===0&&(Wa&268435455)===0||pr(sn,dn)}function Ka(t,i){var o=Mt;Mt|=2;var l=kp();(sn!==t||dn!==i)&&(Bi=null,zr(t,i));do try{gv();break}catch(f){Op(t,f)}while(!0);if(Uc(),Mt=o,Ga.current=l,qt!==null)throw Error(n(261));return sn=null,dn=0,Qt}function gv(){for(;qt!==null;)Bp(qt)}function vv(){for(;qt!==null&&!q();)Bp(qt)}function Bp(t){var i=Gp(t.alternate,t,Gn);t.memoizedProps=t.pendingProps,i===null?zp(t):qt=i,hu.current=null}function zp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=cv(o,i,Gn),o!==null){qt=o;return}}else{if(o=uv(o,i),o!==null){o.flags&=32767,qt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,qt=null;return}}if(i=i.sibling,i!==null){qt=i;return}qt=i=t}while(i!==null);Qt===0&&(Qt=5)}function Vr(t,i,o){var l=Nt,f=ei.transition;try{ei.transition=null,Nt=1,_v(t,i,o,l)}finally{ei.transition=f,Nt=l}return null}function _v(t,i,o,l){do Rs();while(fr!==null);if((Mt&6)!==0)throw Error(n(327));o=t.finishedWork;var f=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var p=o.lanes|o.childLanes;if(ra(t,p),t===sn&&(qt=sn=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Xa||(Xa=!0,Wp(rt,function(){return Rs(),null})),p=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||p){p=ei.transition,ei.transition=null;var w=Nt;Nt=1;var U=Mt;Mt|=4,hu.current=null,fv(t,o),Pp(o,t),k0(Mc),aa=!!Sc,Mc=Sc=null,t.current=o,hv(o),Ce(),Mt=U,Nt=w,ei.transition=p}else t.current=o;if(Xa&&(Xa=!1,fr=t,Ya=f),p=t.pendingLanes,p===0&&(dr=null),fn(o.stateNode),Ln(t,Te()),i!==null)for(l=t.onRecoverableError,o=0;o<i.length;o++)f=i[o],l(f.value,{componentStack:f.stack,digest:f.digest});if(ja)throw ja=!1,t=gu,gu=null,t;return(Ya&1)!==0&&t.tag!==0&&Rs(),p=t.pendingLanes,(p&1)!==0?t===vu?Uo++:(Uo=0,vu=t):Uo=0,ar(),null}function Rs(){if(fr!==null){var t=Rf(Ya),i=ei.transition,o=Nt;try{if(ei.transition=null,Nt=16>t?16:t,fr===null)var l=!1;else{if(t=fr,fr=null,Ya=0,(Mt&6)!==0)throw Error(n(331));var f=Mt;for(Mt|=4,ke=t.current;ke!==null;){var p=ke,w=p.child;if((ke.flags&16)!==0){var U=p.deletions;if(U!==null){for(var z=0;z<U.length;z++){var ie=U[z];for(ke=ie;ke!==null;){var ye=ke;switch(ye.tag){case 0:case 11:case 15:No(8,ye,p)}var we=ye.child;if(we!==null)we.return=ye,ke=we;else for(;ke!==null;){ye=ke;var xe=ye.sibling,Ue=ye.return;if(Tp(ye),ye===ie){ke=null;break}if(xe!==null){xe.return=Ue,ke=xe;break}ke=Ue}}}var ze=p.alternate;if(ze!==null){var He=ze.child;if(He!==null){ze.child=null;do{var Yt=He.sibling;He.sibling=null,He=Yt}while(He!==null)}}ke=p}}if((p.subtreeFlags&2064)!==0&&w!==null)w.return=p,ke=w;else e:for(;ke!==null;){if(p=ke,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:No(9,p,p.return)}var Z=p.sibling;if(Z!==null){Z.return=p.return,ke=Z;break e}ke=p.return}}var G=t.current;for(ke=G;ke!==null;){w=ke;var ee=w.child;if((w.subtreeFlags&2064)!==0&&ee!==null)ee.return=w,ke=ee;else e:for(w=G;ke!==null;){if(U=ke,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Ha(9,U)}}catch(je){jt(U,U.return,je)}if(U===w){ke=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,ke=Ae;break e}ke=U.return}}if(Mt=f,ar(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(bt,t)}catch{}l=!0}return l}finally{Nt=o,ei.transition=i}}return!1}function Vp(t,i,o){i=ws(o,i),i=sp(t,i,1),t=cr(t,i,1),i=Mn(),t!==null&&(An(t,1,i),Ln(t,i))}function jt(t,i,o){if(t.tag===3)Vp(t,t,o);else for(;i!==null;){if(i.tag===3){Vp(i,t,o);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(dr===null||!dr.has(l))){t=ws(o,t),t=op(i,t,1),i=cr(i,t,1),t=Mn(),i!==null&&(An(i,1,t),Ln(i,t));break}}i=i.return}}function xv(t,i,o){var l=t.pingCache;l!==null&&l.delete(i),i=Mn(),t.pingedLanes|=t.suspendedLanes&o,sn===t&&(dn&o)===o&&(Qt===4||Qt===3&&(dn&130023424)===dn&&500>Te()-mu?zr(t,0):pu|=o),Ln(t,i)}function Hp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ai,ai<<=1,(ai&130023424)===0&&(ai=4194304)));var o=Mn();t=Fi(t,i),t!==null&&(An(t,i,o),Ln(t,o))}function yv(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Hp(t,o)}function Sv(t,i){var o=0;switch(t.tag){case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(o=f.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),Hp(t,o)}var Gp;Gp=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Cn.current)bn=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return bn=!1,lv(t,i,o);bn=(t.flags&131072)!==0}else bn=!1,Vt&&(i.flags&1048576)!==0&&Mh(i,Ta,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;za(t,i),t=i.pendingProps;var f=gs(i,pn.current);Ms(i,o),f=Xc(null,i,l,t,f,o);var p=Yc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Rn(l)?(p=!0,Ma(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Bc(i),f.updater=ka,i.stateNode=f,f._reactInternals=i,Qc(i,l,t,o),i=iu(null,i,l,!0,p,o)):(i.tag=0,Vt&&p&&bc(i),Sn(null,i,f,o),i=i.child),i;case 16:l=i.elementType;e:{switch(za(t,i),t=i.pendingProps,f=l._init,l=f(l._payload),i.type=l,f=i.tag=Ev(l),t=ui(l,t),f){case 0:i=nu(null,i,l,t,o);break e;case 1:i=mp(null,i,l,t,o);break e;case 11:i=up(null,i,l,t,o);break e;case 14:i=dp(null,i,l,ui(l.type,t),o);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ui(l,f),nu(t,i,l,f,o);case 1:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ui(l,f),mp(t,i,l,f,o);case 3:e:{if(gp(i),t===null)throw Error(n(387));l=i.pendingProps,p=i.memoizedState,f=p.element,Lh(t,i),La(i,l,null,o);var w=i.memoizedState;if(l=w.element,p.isDehydrated)if(p={element:l,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=ws(Error(n(423)),i),i=vp(t,i,l,o,f);break e}else if(l!==f){f=ws(Error(n(424)),i),i=vp(t,i,l,o,f);break e}else for(Hn=rr(i.stateNode.containerInfo.firstChild),Vn=i,Vt=!0,ci=null,o=bh(i,null,l,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(xs(),l===f){i=ki(t,i,o);break e}Sn(t,i,l,o)}i=i.child}return i;case 5:return Ih(i),t===null&&Nc(i),l=i.type,f=i.pendingProps,p=t!==null?t.memoizedProps:null,w=f.children,Ec(l,f)?w=null:p!==null&&Ec(l,p)&&(i.flags|=32),pp(t,i),Sn(t,i,w,o),i.child;case 6:return t===null&&Nc(i),null;case 13:return _p(t,i,o);case 4:return zc(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=ys(i,null,l,o):Sn(t,i,l,o),i.child;case 11:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ui(l,f),up(t,i,l,f,o);case 7:return Sn(t,i,i.pendingProps,o),i.child;case 8:return Sn(t,i,i.pendingProps.children,o),i.child;case 12:return Sn(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(l=i.type._context,f=i.pendingProps,p=i.memoizedProps,w=f.value,Ot(Ra,l._currentValue),l._currentValue=w,p!==null)if(li(p.value,w)){if(p.children===f.children&&!Cn.current){i=ki(t,i,o);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var U=p.dependencies;if(U!==null){w=p.child;for(var z=U.firstContext;z!==null;){if(z.context===l){if(p.tag===1){z=Oi(-1,o&-o),z.tag=2;var ie=p.updateQueue;if(ie!==null){ie=ie.shared;var ye=ie.pending;ye===null?z.next=z:(z.next=ye.next,ye.next=z),ie.pending=z}}p.lanes|=o,z=p.alternate,z!==null&&(z.lanes|=o),Oc(p.return,o,i),U.lanes|=o;break}z=z.next}}else if(p.tag===10)w=p.type===i.type?null:p.child;else if(p.tag===18){if(w=p.return,w===null)throw Error(n(341));w.lanes|=o,U=w.alternate,U!==null&&(U.lanes|=o),Oc(w,o,i),w=p.sibling}else w=p.child;if(w!==null)w.return=p;else for(w=p;w!==null;){if(w===i){w=null;break}if(p=w.sibling,p!==null){p.return=w.return,w=p;break}w=w.return}p=w}Sn(t,i,f.children,o),i=i.child}return i;case 9:return f=i.type,l=i.pendingProps.children,Ms(i,o),f=Jn(f),l=l(f),i.flags|=1,Sn(t,i,l,o),i.child;case 14:return l=i.type,f=ui(l,i.pendingProps),f=ui(l.type,f),dp(t,i,l,f,o);case 15:return fp(t,i,i.type,i.pendingProps,o);case 17:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ui(l,f),za(t,i),i.tag=1,Rn(l)?(t=!0,Ma(i)):t=!1,Ms(i,o),ip(i,l,f),Qc(i,l,f,o),iu(null,i,l,!0,t,o);case 19:return yp(t,i,o);case 22:return hp(t,i,o)}throw Error(n(156,i.tag))};function Wp(t,i){return re(t,i)}function Mv(t,i,o,l){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,i,o,l){return new Mv(t,i,o,l)}function Eu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ev(t){if(typeof t=="function")return Eu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ne)return 11;if(t===fe)return 14}return 2}function mr(t,i){var o=t.alternate;return o===null?(o=ti(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Za(t,i,o,l,f,p){var w=2;if(l=t,typeof t=="function")Eu(t)&&(w=1);else if(typeof t=="string")w=5;else e:switch(t){case D:return Hr(o.children,f,p,i);case k:w=8,f|=8;break;case b:return t=ti(12,o,i,f|2),t.elementType=b,t.lanes=p,t;case J:return t=ti(13,o,i,f),t.elementType=J,t.lanes=p,t;case ce:return t=ti(19,o,i,f),t.elementType=ce,t.lanes=p,t;case ue:return Ja(o,f,p,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case T:w=10;break e;case B:w=9;break e;case ne:w=11;break e;case fe:w=14;break e;case oe:w=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=ti(w,o,i,f),i.elementType=t,i.type=l,i.lanes=p,i}function Hr(t,i,o,l){return t=ti(7,t,l,i),t.lanes=o,t}function Ja(t,i,o,l){return t=ti(22,t,l,i),t.elementType=ue,t.lanes=o,t.stateNode={isHidden:!1},t}function wu(t,i,o){return t=ti(6,t,null,i),t.lanes=o,t}function Tu(t,i,o){return i=ti(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function wv(t,i,o,l,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$n(0),this.expirationTimes=$n(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$n(0),this.identifierPrefix=l,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Au(t,i,o,l,f,p,w,U,z){return t=new wv(t,i,o,U,z),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ti(3,null,null,i),t.current=p,p.stateNode=t,p.memoizedState={element:l,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bc(p),t}function Tv(t,i,o){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:l==null?null:""+l,children:t,containerInfo:i,implementation:o}}function jp(t){if(!t)return or;t=t._reactInternals;e:{if(xi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Rn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(Rn(o))return xh(t,o,i)}return i}function Xp(t,i,o,l,f,p,w,U,z){return t=Au(o,l,!0,t,f,p,w,U,z),t.context=jp(null),o=t.current,l=Mn(),f=hr(o),p=Oi(l,f),p.callback=i??null,cr(o,p,f),t.current.lanes=f,An(t,f,l),Ln(t,l),t}function Qa(t,i,o,l){var f=i.current,p=Mn(),w=hr(f);return o=jp(o),i.context===null?i.context=o:i.pendingContext=o,i=Oi(p,w),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=cr(f,i,w),t!==null&&(hi(t,f,w,p),Pa(t,f,w)),w}function el(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Yp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function Cu(t,i){Yp(t,i),(t=t.alternate)&&Yp(t,i)}function Av(){return null}var qp=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ru(t){this._internalRoot=t}tl.prototype.render=Ru.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Qa(t,i,null,null)},tl.prototype.unmount=Ru.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Br(function(){Qa(null,t,null,null)}),i[Ni]=null}};function tl(t){this._internalRoot=t}tl.prototype.unstable_scheduleHydration=function(t){if(t){var i=Lf();t={blockedOn:null,target:t,priority:i};for(var o=0;o<tr.length&&i!==0&&i<tr[o].priority;o++);tr.splice(o,0,t),o===0&&If(t)}};function bu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function nl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function $p(){}function Cv(t,i,o,l,f){if(f){if(typeof l=="function"){var p=l;l=function(){var ie=el(w);p.call(ie)}}var w=Xp(i,l,t,0,null,!1,!1,"",$p);return t._reactRootContainer=w,t[Ni]=w.current,xo(t.nodeType===8?t.parentNode:t),Br(),w}for(;f=t.lastChild;)t.removeChild(f);if(typeof l=="function"){var U=l;l=function(){var ie=el(z);U.call(ie)}}var z=Au(t,0,!1,null,null,!1,!1,"",$p);return t._reactRootContainer=z,t[Ni]=z.current,xo(t.nodeType===8?t.parentNode:t),Br(function(){Qa(i,z,o,l)}),z}function il(t,i,o,l,f){var p=o._reactRootContainer;if(p){var w=p;if(typeof f=="function"){var U=f;f=function(){var z=el(w);U.call(z)}}Qa(i,w,t,f)}else w=Cv(o,i,t,f,l);return el(w)}bf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=Zt(i.pendingLanes);o!==0&&(Ql(i,o|1),Ln(i,Te()),(Mt&6)===0&&(Cs=Te()+500,ar()))}break;case 13:Br(function(){var l=Fi(t,1);if(l!==null){var f=Mn();hi(l,t,1,f)}}),Cu(t,1)}},ec=function(t){if(t.tag===13){var i=Fi(t,134217728);if(i!==null){var o=Mn();hi(i,t,134217728,o)}Cu(t,134217728)}},Pf=function(t){if(t.tag===13){var i=hr(t),o=Fi(t,i);if(o!==null){var l=Mn();hi(o,t,i,l)}Cu(t,i)}},Lf=function(){return Nt},Nf=function(t,i){var o=Nt;try{return Nt=t,i()}finally{Nt=o}},be=function(t,i,o){switch(i){case"input":if(ft(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var l=o[i];if(l!==t&&l.form===t.form){var f=ya(l);if(!f)throw Error(n(90));ct(l),ft(l,f)}}}break;case"textarea":ve(t,o);break;case"select":i=o.value,i!=null&&N(t,!!o.multiple,i,!1)}},yt=yu,Ft=Br;var Rv={usingClientEntryPoint:!1,Events:[Mo,ps,ya,pe,$e,yu]},Fo={findFiberByHostInstance:Lr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bv={bundleType:Fo.bundleType,version:Fo.version,rendererPackageName:Fo.rendererPackageName,rendererConfig:Fo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=R(t),t===null?null:t.stateNode},findFiberByHostInstance:Fo.findFiberByHostInstance||Av,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{bt=rl.inject(bv),vt=rl}catch{}}return Nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rv,Nn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!bu(i))throw Error(n(200));return Tv(t,i,null,o)},Nn.createRoot=function(t,i){if(!bu(t))throw Error(n(299));var o=!1,l="",f=qp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Au(t,1,!1,null,null,o,!1,l,f),t[Ni]=i.current,xo(t.nodeType===8?t.parentNode:t),new Ru(i)},Nn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=R(i),t=t===null?null:t.stateNode,t},Nn.flushSync=function(t){return Br(t)},Nn.hydrate=function(t,i,o){if(!nl(i))throw Error(n(200));return il(null,t,i,!0,o)},Nn.hydrateRoot=function(t,i,o){if(!bu(t))throw Error(n(405));var l=o!=null&&o.hydratedSources||null,f=!1,p="",w=qp;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onRecoverableError!==void 0&&(w=o.onRecoverableError)),i=Xp(i,null,t,1,o??null,f,!1,p,w),t[Ni]=i.current,xo(t),l)for(t=0;t<l.length;t++)o=l[t],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new tl(i)},Nn.render=function(t,i,o){if(!nl(i))throw Error(n(200));return il(null,t,i,!1,o)},Nn.unmountComponentAtNode=function(t){if(!nl(t))throw Error(n(40));return t._reactRootContainer?(Br(function(){il(null,null,t,!1,function(){t._reactRootContainer=null,t[Ni]=null})}),!0):!1},Nn.unstable_batchedUpdates=yu,Nn.unstable_renderSubtreeIntoContainer=function(t,i,o,l){if(!nl(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return il(t,i,o,!1,l)},Nn.version="18.3.1-next-f1338f8080-20240426",Nn}var im;function Ov(){if(im)return Nu.exports;im=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Nu.exports=Fv(),Nu.exports}var rm;function kv(){if(rm)return sl;rm=1;var s=Ov();return sl.createRoot=s.createRoot,sl.hydrateRoot=s.hydrateRoot,sl}var Bv=kv();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),gg=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=Pt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:a="",children:c,iconNode:u,...d},h)=>Pt.createElement("svg",{ref:h,...Vv,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:gg("lucide",a),...d},[...u.map(([m,_])=>Pt.createElement(m,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ht=(s,e)=>{const n=Pt.forwardRef(({className:r,...a},c)=>Pt.createElement(Hv,{ref:c,iconNode:e,className:gg(`lucide-${zv(s)}`,r),...a}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=Ht("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=Ht("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=Ht("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=Ht("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=Ht("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=Ht("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=Ht("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=Ht("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=Ht("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=Ht("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=Ht("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=Ht("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=Ht("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=Ht("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=Ht("Puzzle",[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",key:"w46dr5"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=Ht("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=Ht("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=Ht("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=Ht("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=Ht("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=Ht("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=Ht("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=Ht("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=Ht("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);function d_({t:s,lang:e,onToggleLang:n,overdrive:r,onSecretTap:a}){const[c,u]=Pt.useState(!1),d=[{href:"#spawn",label:s.nav.spawn},{href:"#stats",label:s.nav.stats},{href:"#quests",label:s.nav.quests},{href:"#loadout",label:s.nav.loadout},{href:"#certs",label:s.nav.certs},{href:"#origin",label:s.nav.origin}];return I.jsxs("header",{className:"sticky top-0 z-50 border-b border-cyan-500/15 bg-[#070b14]/85 backdrop-blur-xl",children:[I.jsxs("div",{className:"mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6",children:[I.jsxs("a",{href:"#spawn",className:"group flex items-center gap-3",children:[I.jsx("span",{className:"hud-cut-sm flex h-9 w-9 items-center justify-center bg-gradient-to-br from-cyan-400 to-sky-600 font-mono text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-105",children:"S"}),I.jsxs("div",{className:"leading-tight",children:[I.jsxs("div",{className:"flex items-center gap-2 font-mono text-sm font-bold tracking-wider text-white",children:[I.jsx("span",{children:"Dipen"}),I.jsx("button",{type:"button",onClick:h=>{h.preventDefault(),h.stopPropagation(),a==null||a()},title:r?"OVERDRIVE ACTIVE":"LV.01",className:`cursor-pointer rounded-sm border px-1.5 py-0.5 text-[10px] font-semibold transition-all active:scale-90 ${r?"border-amber-400/70 bg-amber-500/25 text-amber-200 shadow-sm shadow-amber-400/40":"border-[#ff4655]/40 bg-[#ff4655]/20 text-[#ff6b77] hover:border-[#ff4655]/80"}`,children:r?"LV.99":"LV.01"})]}),I.jsx("div",{className:"font-mono text-[10px] tracking-widest text-slate-400",children:s.meta.server})]})]}),I.jsx("nav",{className:"hidden items-center gap-1 md:flex",children:d.map(h=>I.jsx("a",{href:h.href,className:"rounded-sm px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-300 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300",children:h.label},h.href))}),I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsxs("button",{onClick:n,className:"hud-cut-sm flex items-center gap-1.5 border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs font-semibold tracking-wider text-cyan-200 transition-all hover:border-cyan-300 hover:bg-cyan-400/20 cursor-pointer","aria-label":"Toggle language",children:[I.jsx(Jv,{className:"h-3.5 w-3.5 text-cyan-300"}),I.jsx("span",{children:s.meta.langToggle})]}),I.jsx("button",{onClick:()=>u(h=>!h),className:"flex h-9 w-9 items-center justify-center rounded-sm border border-slate-700 text-slate-200 md:hidden cursor-pointer","aria-label":"Toggle menu",children:c?I.jsx(_g,{className:"h-4 w-4"}):I.jsx(t_,{className:"h-4 w-4"})})]})]}),c&&I.jsx("div",{className:"border-t border-slate-800 bg-[#070b14]/95 px-4 py-3 md:hidden",children:I.jsx("div",{className:"grid grid-cols-2 gap-2",children:d.map(h=>I.jsx("a",{href:h.href,onClick:()=>u(!1),className:"rounded-sm border border-slate-800/80 bg-slate-900/50 px-3 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300",children:h.label},h.href))})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const of="170",f_=0,sm=1,h_=2,xg=1,p_=2,ji=3,Cr=0,On=1,Ai=2,Tr=0,Ws=1,om=2,am=3,lm=4,m_=5,Zr=100,g_=101,v_=102,__=103,x_=104,y_=200,S_=201,M_=202,E_=203,gd=204,vd=205,w_=206,T_=207,A_=208,C_=209,R_=210,b_=211,P_=212,L_=213,N_=214,_d=0,xd=1,yd=2,Ys=3,Sd=4,Md=5,Ed=6,wd=7,yg=0,D_=1,I_=2,Ar=0,U_=1,F_=2,O_=3,k_=4,B_=5,z_=6,V_=7,Sg=300,qs=301,$s=302,Td=303,Ad=304,Xl=306,Cd=1e3,Qr=1001,Rd=1002,_i=1003,H_=1004,ol=1005,Ci=1006,Uu=1007,es=1008,Ki=1009,Mg=1010,Eg=1011,qo=1012,af=1013,is=1014,Xi=1015,$o=1016,lf=1017,cf=1018,Ks=1020,wg=35902,Tg=1021,Ag=1022,vi=1023,Cg=1024,Rg=1025,js=1026,Zs=1027,bg=1028,uf=1029,Pg=1030,df=1031,ff=1033,Ul=33776,Fl=33777,Ol=33778,kl=33779,bd=35840,Pd=35841,Ld=35842,Nd=35843,Dd=36196,Id=37492,Ud=37496,Fd=37808,Od=37809,kd=37810,Bd=37811,zd=37812,Vd=37813,Hd=37814,Gd=37815,Wd=37816,jd=37817,Xd=37818,Yd=37819,qd=37820,$d=37821,Bl=36492,Kd=36494,Zd=36495,Lg=36283,Jd=36284,Qd=36285,ef=36286,G_=3200,W_=3201,Ng=0,j_=1,Er="",ii="srgb",to="srgb-linear",Yl="linear",Dt="srgb",bs=7680,cm=519,X_=512,Y_=513,q_=514,Dg=515,$_=516,K_=517,Z_=518,J_=519,um=35044,dm="300 es",Yi=2e3,Hl=2001;class no{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const c=a.indexOf(n);c!==-1&&a.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let c=0,u=a.length;c<u;c++)a[c].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=Math.PI/180,tf=180/Math.PI;function Ko(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function Un(s,e,n){return Math.max(e,Math.min(n,s))}function Q_(s,e){return(s%e+e)%e}function Fu(s,e,n){return(1-n)*s+n*e}function ko(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class _t{constructor(e=0,n=0){_t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6],this.y=a[1]*n+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),a=Math.sin(n),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*a+e.x,this.y=c*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,n,r,a,c,u,d,h,m){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,a,c,u,d,h,m)}set(e,n,r,a,c,u,d,h,m){const _=this.elements;return _[0]=e,_[1]=a,_[2]=d,_[3]=n,_[4]=c,_[5]=h,_[6]=r,_[7]=u,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,c=this.elements,u=r[0],d=r[3],h=r[6],m=r[1],_=r[4],g=r[7],y=r[2],S=r[5],E=r[8],M=a[0],x=a[3],v=a[6],L=a[1],P=a[4],C=a[7],H=a[2],F=a[5],D=a[8];return c[0]=u*M+d*L+h*H,c[3]=u*x+d*P+h*F,c[6]=u*v+d*C+h*D,c[1]=m*M+_*L+g*H,c[4]=m*x+_*P+g*F,c[7]=m*v+_*C+g*D,c[2]=y*M+S*L+E*H,c[5]=y*x+S*P+E*F,c[8]=y*v+S*C+E*D,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],a=e[2],c=e[3],u=e[4],d=e[5],h=e[6],m=e[7],_=e[8];return n*u*_-n*d*m-r*c*_+r*d*h+a*c*m-a*u*h}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],c=e[3],u=e[4],d=e[5],h=e[6],m=e[7],_=e[8],g=_*u-d*m,y=d*h-_*c,S=m*c-u*h,E=n*g+r*y+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=g*M,e[1]=(a*m-_*r)*M,e[2]=(d*r-a*u)*M,e[3]=y*M,e[4]=(_*n-a*h)*M,e[5]=(a*c-d*n)*M,e[6]=S*M,e[7]=(r*h-m*n)*M,e[8]=(u*n-r*c)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,a,c,u,d){const h=Math.cos(c),m=Math.sin(c);return this.set(r*h,r*m,-r*(h*u+m*d)+u+e,-a*m,a*h,-a*(-m*u+h*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(Ou.makeScale(e,n)),this}rotate(e){return this.premultiply(Ou.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ou.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<9;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ou=new dt;function Ig(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ex(){const s=Gl("canvas");return s.style.display="block",s}const fm={};function jo(s){s in fm||(fm[s]=!0,console.warn(s))}function tx(s,e,n){return new Promise(function(r,a){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}function nx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ix(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Dt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Dt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Er?Yl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const hm=[.64,.33,.3,.6,.15,.06],pm=[.2126,.7152,.0722],mm=[.3127,.329],gm=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[to]:{primaries:hm,whitePoint:mm,transfer:Yl,toXYZ:gm,fromXYZ:vm,luminanceCoefficients:pm,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:hm,whitePoint:mm,transfer:Dt,toXYZ:gm,fromXYZ:vm,luminanceCoefficients:pm,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}});let Ps;class rx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=Gl("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ps}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Gl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),c=a.data;for(let u=0;u<c.length;u++)c[u]=$i(c[u]/255)*255;return r.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor($i(n[r]/255)*255):n[r]=$i(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sx=0;class Ug{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ko(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let c;if(Array.isArray(a)){c=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?c.push(ku(a[u].image)):c.push(ku(a[u]))}else c=ku(a);r.url=c}return n||(e.images[this.uuid]=r),r}}function ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ox=0;class kn extends no{constructor(e=kn.DEFAULT_IMAGE,n=kn.DEFAULT_MAPPING,r=Qr,a=Qr,c=Ci,u=es,d=vi,h=Ki,m=kn.DEFAULT_ANISOTROPY,_=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ko(),this.name="",this.source=new Ug(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=c,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cd:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Rd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cd:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Rd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Sg;kn.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,n=0,r=0,a=1){It.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,c=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*a+u[12]*c,this.y=u[1]*n+u[5]*r+u[9]*a+u[13]*c,this.z=u[2]*n+u[6]*r+u[10]*a+u[14]*c,this.w=u[3]*n+u[7]*r+u[11]*a+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,a,c;const h=e.elements,m=h[0],_=h[4],g=h[8],y=h[1],S=h[5],E=h[9],M=h[2],x=h[6],v=h[10];if(Math.abs(_-y)<.01&&Math.abs(g-M)<.01&&Math.abs(E-x)<.01){if(Math.abs(_+y)<.1&&Math.abs(g+M)<.1&&Math.abs(E+x)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(m+1)/2,C=(S+1)/2,H=(v+1)/2,F=(_+y)/4,D=(g+M)/4,k=(E+x)/4;return P>C&&P>H?P<.01?(r=0,a=.707106781,c=.707106781):(r=Math.sqrt(P),a=F/r,c=D/r):C>H?C<.01?(r=.707106781,a=0,c=.707106781):(a=Math.sqrt(C),r=F/a,c=k/a):H<.01?(r=.707106781,a=.707106781,c=0):(c=Math.sqrt(H),r=D/c,a=k/c),this.set(r,a,c,n),this}let L=Math.sqrt((x-E)*(x-E)+(g-M)*(g-M)+(y-_)*(y-_));return Math.abs(L)<.001&&(L=1),this.x=(x-E)/L,this.y=(g-M)/L,this.z=(y-_)/L,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ax extends no{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new It(0,0,e,n),this.scissorTest=!1,this.viewport=new It(0,0,e,n);const a={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new kn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let a=0,c=this.textures.length;a<c;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Ug(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends ax{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Fg extends kn{constructor(e=null,n=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lx extends kn{constructor(e=null,n=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zo{constructor(e=0,n=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=a}static slerpFlat(e,n,r,a,c,u,d){let h=r[a+0],m=r[a+1],_=r[a+2],g=r[a+3];const y=c[u+0],S=c[u+1],E=c[u+2],M=c[u+3];if(d===0){e[n+0]=h,e[n+1]=m,e[n+2]=_,e[n+3]=g;return}if(d===1){e[n+0]=y,e[n+1]=S,e[n+2]=E,e[n+3]=M;return}if(g!==M||h!==y||m!==S||_!==E){let x=1-d;const v=h*y+m*S+_*E+g*M,L=v>=0?1:-1,P=1-v*v;if(P>Number.EPSILON){const H=Math.sqrt(P),F=Math.atan2(H,v*L);x=Math.sin(x*F)/H,d=Math.sin(d*F)/H}const C=d*L;if(h=h*x+y*C,m=m*x+S*C,_=_*x+E*C,g=g*x+M*C,x===1-d){const H=1/Math.sqrt(h*h+m*m+_*_+g*g);h*=H,m*=H,_*=H,g*=H}}e[n]=h,e[n+1]=m,e[n+2]=_,e[n+3]=g}static multiplyQuaternionsFlat(e,n,r,a,c,u){const d=r[a],h=r[a+1],m=r[a+2],_=r[a+3],g=c[u],y=c[u+1],S=c[u+2],E=c[u+3];return e[n]=d*E+_*g+h*S-m*y,e[n+1]=h*E+_*y+m*g-d*S,e[n+2]=m*E+_*S+d*y-h*g,e[n+3]=_*E-d*g-h*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,a=e._y,c=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(r/2),_=d(a/2),g=d(c/2),y=h(r/2),S=h(a/2),E=h(c/2);switch(u){case"XYZ":this._x=y*_*g+m*S*E,this._y=m*S*g-y*_*E,this._z=m*_*E+y*S*g,this._w=m*_*g-y*S*E;break;case"YXZ":this._x=y*_*g+m*S*E,this._y=m*S*g-y*_*E,this._z=m*_*E-y*S*g,this._w=m*_*g+y*S*E;break;case"ZXY":this._x=y*_*g-m*S*E,this._y=m*S*g+y*_*E,this._z=m*_*E+y*S*g,this._w=m*_*g-y*S*E;break;case"ZYX":this._x=y*_*g-m*S*E,this._y=m*S*g+y*_*E,this._z=m*_*E-y*S*g,this._w=m*_*g+y*S*E;break;case"YZX":this._x=y*_*g+m*S*E,this._y=m*S*g+y*_*E,this._z=m*_*E-y*S*g,this._w=m*_*g-y*S*E;break;case"XZY":this._x=y*_*g-m*S*E,this._y=m*S*g-y*_*E,this._z=m*_*E+y*S*g,this._w=m*_*g+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],a=n[4],c=n[8],u=n[1],d=n[5],h=n[9],m=n[2],_=n[6],g=n[10],y=r+d+g;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(_-h)*S,this._y=(c-m)*S,this._z=(u-a)*S}else if(r>d&&r>g){const S=2*Math.sqrt(1+r-d-g);this._w=(_-h)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-r-g);this._w=(c-m)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(h+_)/S}else{const S=2*Math.sqrt(1+g-r-d);this._w=(u-a)/S,this._x=(c+m)/S,this._y=(h+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,n/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,a=e._y,c=e._z,u=e._w,d=n._x,h=n._y,m=n._z,_=n._w;return this._x=r*_+u*d+a*m-c*h,this._y=a*_+u*h+c*d-r*m,this._z=c*_+u*m+r*h-a*d,this._w=u*_-r*d-a*h-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,a=this._y,c=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=c,this;const h=1-d*d;if(h<=Number.EPSILON){const S=1-n;return this._w=S*u+n*this._w,this._x=S*r+n*this._x,this._y=S*a+n*this._y,this._z=S*c+n*this._z,this.normalize(),this}const m=Math.sqrt(h),_=Math.atan2(m,d),g=Math.sin((1-n)*_)/m,y=Math.sin(n*_)/m;return this._w=u*g+this._w*y,this._x=r*g+this._x*y,this._y=a*g+this._y*y,this._z=c*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,n=0,r=0){j.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(_m.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(_m.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,a=this.z,c=e.elements;return this.x=c[0]*n+c[3]*r+c[6]*a,this.y=c[1]*n+c[4]*r+c[7]*a,this.z=c[2]*n+c[5]*r+c[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,c=e.elements,u=1/(c[3]*n+c[7]*r+c[11]*a+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*a+c[12])*u,this.y=(c[1]*n+c[5]*r+c[9]*a+c[13])*u,this.z=(c[2]*n+c[6]*r+c[10]*a+c[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,a=this.z,c=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*a-d*r),_=2*(d*n-c*a),g=2*(c*r-u*n);return this.x=n+h*m+u*g-d*_,this.y=r+h*_+d*m-c*g,this.z=a+h*g+c*_-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,a=this.z,c=e.elements;return this.x=c[0]*n+c[4]*r+c[8]*a,this.y=c[1]*n+c[5]*r+c[9]*a,this.z=c[2]*n+c[6]*r+c[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,a=e.y,c=e.z,u=n.x,d=n.y,h=n.z;return this.x=a*h-c*d,this.y=c*u-r*h,this.z=r*d-a*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const a=Math.sin(n)*e;return this.x=a*Math.sin(r),this.y=Math.cos(n)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bu=new j,_m=new Zo;class Jo{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(pi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(pi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=pi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=c.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,pi):pi.fromBufferAttribute(c,u),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),al.copy(r.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}const a=e.children;for(let c=0,u=a.length;c<u;c++)this.expandByObject(a[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),ll.subVectors(this.max,Bo),Ls.subVectors(e.a,Bo),Ns.subVectors(e.b,Bo),Ds.subVectors(e.c,Bo),vr.subVectors(Ns,Ls),_r.subVectors(Ds,Ns),Gr.subVectors(Ls,Ds);let n=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Gr.z,Gr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Gr.z,0,-Gr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Gr.y,Gr.x,0];return!zu(n,Ls,Ns,Ds,ll)||(n=[1,0,0,0,1,0,0,0,1],!zu(n,Ls,Ns,Ds,ll))?!1:(cl.crossVectors(vr,_r),n=[cl.x,cl.y,cl.z],zu(n,Ls,Ns,Ds,ll))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zi=[new j,new j,new j,new j,new j,new j,new j,new j],pi=new j,al=new Jo,Ls=new j,Ns=new j,Ds=new j,vr=new j,_r=new j,Gr=new j,Bo=new j,ll=new j,cl=new j,Wr=new j;function zu(s,e,n,r,a){for(let c=0,u=s.length-3;c<=u;c+=3){Wr.fromArray(s,c);const d=a.x*Math.abs(Wr.x)+a.y*Math.abs(Wr.y)+a.z*Math.abs(Wr.z),h=e.dot(Wr),m=n.dot(Wr),_=r.dot(Wr);if(Math.max(-Math.max(h,m,_),Math.min(h,m,_))>d)return!1}return!0}const cx=new Jo,zo=new j,Vu=new j;class Qo{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):cx.setFromPoints(e).getCenter(r);let a=0;for(let c=0,u=e.length;c<u;c++)a=Math.max(a,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);const n=zo.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),a=(r-this.radius)*.5;this.center.addScaledVector(zo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Vu)),this.expandByPoint(zo.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vi=new j,Hu=new j,ul=new j,xr=new j,Gu=new j,dl=new j,Wu=new j;class hf{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(e))}distanceSqToSegment(e,n,r,a){Hu.copy(e).add(n).multiplyScalar(.5),ul.copy(n).sub(e).normalize(),xr.copy(this.origin).sub(Hu);const c=e.distanceTo(n)*.5,u=-this.direction.dot(ul),d=xr.dot(this.direction),h=-xr.dot(ul),m=xr.lengthSq(),_=Math.abs(1-u*u);let g,y,S,E;if(_>0)if(g=u*h-d,y=u*d-h,E=c*_,g>=0)if(y>=-E)if(y<=E){const M=1/_;g*=M,y*=M,S=g*(g+u*y+2*d)+y*(u*g+y+2*h)+m}else y=c,g=Math.max(0,-(u*y+d)),S=-g*g+y*(y+2*h)+m;else y=-c,g=Math.max(0,-(u*y+d)),S=-g*g+y*(y+2*h)+m;else y<=-E?(g=Math.max(0,-(-u*c+d)),y=g>0?-c:Math.min(Math.max(-c,-h),c),S=-g*g+y*(y+2*h)+m):y<=E?(g=0,y=Math.min(Math.max(-c,-h),c),S=y*(y+2*h)+m):(g=Math.max(0,-(u*c+d)),y=g>0?c:Math.min(Math.max(-c,-h),c),S=-g*g+y*(y+2*h)+m);else y=u>0?-c:c,g=Math.max(0,-(u*y+d)),S=-g*g+y*(y+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),a&&a.copy(Hu).addScaledVector(ul,y),S}intersectSphere(e,n){Vi.subVectors(e.center,this.origin);const r=Vi.dot(this.direction),a=Vi.dot(Vi)-r*r,c=e.radius*e.radius;if(a>c)return null;const u=Math.sqrt(c-a),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,n):this.at(d,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,a,c,u,d,h;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,a=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,a=(e.min.x-y.x)*m),_>=0?(c=(e.min.y-y.y)*_,u=(e.max.y-y.y)*_):(c=(e.max.y-y.y)*_,u=(e.min.y-y.y)*_),r>u||c>a||((c>r||isNaN(r))&&(r=c),(u<a||isNaN(a))&&(a=u),g>=0?(d=(e.min.z-y.z)*g,h=(e.max.z-y.z)*g):(d=(e.max.z-y.z)*g,h=(e.min.z-y.z)*g),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,n)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,n,r,a,c){Gu.subVectors(n,e),dl.subVectors(r,e),Wu.crossVectors(Gu,dl);let u=this.direction.dot(Wu),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;xr.subVectors(this.origin,e);const h=d*this.direction.dot(dl.crossVectors(xr,dl));if(h<0)return null;const m=d*this.direction.dot(Gu.cross(xr));if(m<0||h+m>u)return null;const _=-d*xr.dot(Wu);return _<0?null:this.at(_/u,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,n,r,a,c,u,d,h,m,_,g,y,S,E,M,x){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,a,c,u,d,h,m,_,g,y,S,E,M,x)}set(e,n,r,a,c,u,d,h,m,_,g,y,S,E,M,x){const v=this.elements;return v[0]=e,v[4]=n,v[8]=r,v[12]=a,v[1]=c,v[5]=u,v[9]=d,v[13]=h,v[2]=m,v[6]=_,v[10]=g,v[14]=y,v[3]=S,v[7]=E,v[11]=M,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,a=1/Is.setFromMatrixColumn(e,0).length(),c=1/Is.setFromMatrixColumn(e,1).length(),u=1/Is.setFromMatrixColumn(e,2).length();return n[0]=r[0]*a,n[1]=r[1]*a,n[2]=r[2]*a,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,a=e.y,c=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(a),m=Math.sin(a),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const y=u*_,S=u*g,E=d*_,M=d*g;n[0]=h*_,n[4]=-h*g,n[8]=m,n[1]=S+E*m,n[5]=y-M*m,n[9]=-d*h,n[2]=M-y*m,n[6]=E+S*m,n[10]=u*h}else if(e.order==="YXZ"){const y=h*_,S=h*g,E=m*_,M=m*g;n[0]=y+M*d,n[4]=E*d-S,n[8]=u*m,n[1]=u*g,n[5]=u*_,n[9]=-d,n[2]=S*d-E,n[6]=M+y*d,n[10]=u*h}else if(e.order==="ZXY"){const y=h*_,S=h*g,E=m*_,M=m*g;n[0]=y-M*d,n[4]=-u*g,n[8]=E+S*d,n[1]=S+E*d,n[5]=u*_,n[9]=M-y*d,n[2]=-u*m,n[6]=d,n[10]=u*h}else if(e.order==="ZYX"){const y=u*_,S=u*g,E=d*_,M=d*g;n[0]=h*_,n[4]=E*m-S,n[8]=y*m+M,n[1]=h*g,n[5]=M*m+y,n[9]=S*m-E,n[2]=-m,n[6]=d*h,n[10]=u*h}else if(e.order==="YZX"){const y=u*h,S=u*m,E=d*h,M=d*m;n[0]=h*_,n[4]=M-y*g,n[8]=E*g+S,n[1]=g,n[5]=u*_,n[9]=-d*_,n[2]=-m*_,n[6]=S*g+E,n[10]=y-M*g}else if(e.order==="XZY"){const y=u*h,S=u*m,E=d*h,M=d*m;n[0]=h*_,n[4]=-g,n[8]=m*_,n[1]=y*g+M,n[5]=u*_,n[9]=S*g-E,n[2]=E*g-S,n[6]=d*_,n[10]=M*g+y}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ux,e,dx)}lookAt(e,n,r){const a=this.elements;return Wn.subVectors(e,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),yr.crossVectors(r,Wn),yr.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),yr.crossVectors(r,Wn)),yr.normalize(),fl.crossVectors(Wn,yr),a[0]=yr.x,a[4]=fl.x,a[8]=Wn.x,a[1]=yr.y,a[5]=fl.y,a[9]=Wn.y,a[2]=yr.z,a[6]=fl.z,a[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,c=this.elements,u=r[0],d=r[4],h=r[8],m=r[12],_=r[1],g=r[5],y=r[9],S=r[13],E=r[2],M=r[6],x=r[10],v=r[14],L=r[3],P=r[7],C=r[11],H=r[15],F=a[0],D=a[4],k=a[8],b=a[12],T=a[1],B=a[5],ne=a[9],J=a[13],ce=a[2],fe=a[6],oe=a[10],ue=a[14],V=a[3],de=a[7],$=a[11],O=a[15];return c[0]=u*F+d*T+h*ce+m*V,c[4]=u*D+d*B+h*fe+m*de,c[8]=u*k+d*ne+h*oe+m*$,c[12]=u*b+d*J+h*ue+m*O,c[1]=_*F+g*T+y*ce+S*V,c[5]=_*D+g*B+y*fe+S*de,c[9]=_*k+g*ne+y*oe+S*$,c[13]=_*b+g*J+y*ue+S*O,c[2]=E*F+M*T+x*ce+v*V,c[6]=E*D+M*B+x*fe+v*de,c[10]=E*k+M*ne+x*oe+v*$,c[14]=E*b+M*J+x*ue+v*O,c[3]=L*F+P*T+C*ce+H*V,c[7]=L*D+P*B+C*fe+H*de,c[11]=L*k+P*ne+C*oe+H*$,c[15]=L*b+P*J+C*ue+H*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],a=e[8],c=e[12],u=e[1],d=e[5],h=e[9],m=e[13],_=e[2],g=e[6],y=e[10],S=e[14],E=e[3],M=e[7],x=e[11],v=e[15];return E*(+c*h*g-a*m*g-c*d*y+r*m*y+a*d*S-r*h*S)+M*(+n*h*S-n*m*y+c*u*y-a*u*S+a*m*_-c*h*_)+x*(+n*m*g-n*d*S-c*u*g+r*u*S+c*d*_-r*m*_)+v*(-a*d*_-n*h*g+n*d*y+a*u*g-r*u*y+r*h*_)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],c=e[3],u=e[4],d=e[5],h=e[6],m=e[7],_=e[8],g=e[9],y=e[10],S=e[11],E=e[12],M=e[13],x=e[14],v=e[15],L=g*x*m-M*y*m+M*h*S-d*x*S-g*h*v+d*y*v,P=E*y*m-_*x*m-E*h*S+u*x*S+_*h*v-u*y*v,C=_*M*m-E*g*m+E*d*S-u*M*S-_*d*v+u*g*v,H=E*g*h-_*M*h-E*d*y+u*M*y+_*d*x-u*g*x,F=n*L+r*P+a*C+c*H;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/F;return e[0]=L*D,e[1]=(M*y*c-g*x*c-M*a*S+r*x*S+g*a*v-r*y*v)*D,e[2]=(d*x*c-M*h*c+M*a*m-r*x*m-d*a*v+r*h*v)*D,e[3]=(g*h*c-d*y*c-g*a*m+r*y*m+d*a*S-r*h*S)*D,e[4]=P*D,e[5]=(_*x*c-E*y*c+E*a*S-n*x*S-_*a*v+n*y*v)*D,e[6]=(E*h*c-u*x*c-E*a*m+n*x*m+u*a*v-n*h*v)*D,e[7]=(u*y*c-_*h*c+_*a*m-n*y*m-u*a*S+n*h*S)*D,e[8]=C*D,e[9]=(E*g*c-_*M*c-E*r*S+n*M*S+_*r*v-n*g*v)*D,e[10]=(u*M*c-E*d*c+E*r*m-n*M*m-u*r*v+n*d*v)*D,e[11]=(_*d*c-u*g*c-_*r*m+n*g*m+u*r*S-n*d*S)*D,e[12]=H*D,e[13]=(_*M*a-E*g*a+E*r*y-n*M*y-_*r*x+n*g*x)*D,e[14]=(E*d*a-u*M*a-E*r*h+n*M*h+u*r*x-n*d*x)*D,e[15]=(u*g*a-_*d*a+_*r*h-n*g*h-u*r*y+n*d*y)*D,this}scale(e){const n=this.elements,r=e.x,a=e.y,c=e.z;return n[0]*=r,n[4]*=a,n[8]*=c,n[1]*=r,n[5]*=a,n[9]*=c,n[2]*=r,n[6]*=a,n[10]*=c,n[3]*=r,n[7]*=a,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),a=Math.sin(n),c=1-r,u=e.x,d=e.y,h=e.z,m=c*u,_=c*d;return this.set(m*u+r,m*d-a*h,m*h+a*d,0,m*d+a*h,_*d+r,_*h-a*u,0,m*h-a*d,_*h+a*u,c*h*h+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,a,c,u){return this.set(1,r,c,0,e,1,u,0,n,a,1,0,0,0,0,1),this}compose(e,n,r){const a=this.elements,c=n._x,u=n._y,d=n._z,h=n._w,m=c+c,_=u+u,g=d+d,y=c*m,S=c*_,E=c*g,M=u*_,x=u*g,v=d*g,L=h*m,P=h*_,C=h*g,H=r.x,F=r.y,D=r.z;return a[0]=(1-(M+v))*H,a[1]=(S+C)*H,a[2]=(E-P)*H,a[3]=0,a[4]=(S-C)*F,a[5]=(1-(y+v))*F,a[6]=(x+L)*F,a[7]=0,a[8]=(E+P)*D,a[9]=(x-L)*D,a[10]=(1-(y+M))*D,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,r){const a=this.elements;let c=Is.set(a[0],a[1],a[2]).length();const u=Is.set(a[4],a[5],a[6]).length(),d=Is.set(a[8],a[9],a[10]).length();this.determinant()<0&&(c=-c),e.x=a[12],e.y=a[13],e.z=a[14],mi.copy(this);const m=1/c,_=1/u,g=1/d;return mi.elements[0]*=m,mi.elements[1]*=m,mi.elements[2]*=m,mi.elements[4]*=_,mi.elements[5]*=_,mi.elements[6]*=_,mi.elements[8]*=g,mi.elements[9]*=g,mi.elements[10]*=g,n.setFromRotationMatrix(mi),r.x=c,r.y=u,r.z=d,this}makePerspective(e,n,r,a,c,u,d=Yi){const h=this.elements,m=2*c/(n-e),_=2*c/(r-a),g=(n+e)/(n-e),y=(r+a)/(r-a);let S,E;if(d===Yi)S=-(u+c)/(u-c),E=-2*u*c/(u-c);else if(d===Hl)S=-u/(u-c),E=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,r,a,c,u,d=Yi){const h=this.elements,m=1/(n-e),_=1/(r-a),g=1/(u-c),y=(n+e)*m,S=(r+a)*_;let E,M;if(d===Yi)E=(u+c)*g,M=-2*g;else if(d===Hl)E=c*g,M=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*_,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=M,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Is=new j,mi=new zt,ux=new j(0,0,0),dx=new j(1,1,1),yr=new j,fl=new j,Wn=new j,xm=new zt,ym=new Zo;class Ri{constructor(e=0,n=0,r=0,a=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,a=this._order){return this._x=e,this._y=n,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const a=e.elements,c=a[0],u=a[4],d=a[8],h=a[1],m=a[5],_=a[9],g=a[2],y=a[6],S=a[10];switch(n){case"XYZ":this._y=Math.asin(Un(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Un(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,c));break;case"ZYX":this._y=Math.asin(-Un(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(h,c)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ym.setFromEuler(this),this.setFromQuaternion(ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Og{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fx=0;const Sm=new j,Us=new Zo,Hi=new zt,hl=new j,Vo=new j,hx=new j,px=new Zo,Mm=new j(1,0,0),Em=new j(0,1,0),wm=new j(0,0,1),Tm={type:"added"},mx={type:"removed"},Fs={type:"childadded",child:null},ju={type:"childremoved",child:null};class ln extends no{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new j,n=new Ri,r=new Zo,a=new j(1,1,1);function c(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new zt},normalMatrix:{value:new dt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Og,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Mm,e)}rotateY(e){return this.rotateOnAxis(Em,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,n){return Sm.copy(e).applyQuaternion(this.quaternion),this.position.add(Sm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Mm,e)}translateY(e){return this.translateOnAxis(Em,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?hl.copy(e):hl.set(e,n,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Vo,hl,this.up):Hi.lookAt(hl,Vo,this.up),this.quaternion.setFromRotationMatrix(Hi),a&&(Hi.extractRotation(a.matrixWorld),Us.setFromRotationMatrix(Hi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(mx),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const a=this.children;for(let c=0,u=a.length;c<u;c++)a[c].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let c=0,u=a.length;c<u;c++)a[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function c(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,_=h.length;m<_;m++){const g=h[m];c(e.shapes,g)}else c(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(c(e.materials,this.material[h]));a.material=d}else a.material=c(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(c(e.animations,h))}}if(n){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),_=u(e.images),g=u(e.shapes),y=u(e.skeletons),S=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(d){const h=[];for(const m in d){const _=d[m];delete _.metadata,h.push(_)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}ln.DEFAULT_UP=new j(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new j,Gi=new j,Xu=new j,Wi=new j,Os=new j,ks=new j,Am=new j,Yu=new j,qu=new j,$u=new j,Ku=new It,Zu=new It,Ju=new It;class ri{constructor(e=new j,n=new j,r=new j){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,a){a.subVectors(r,n),gi.subVectors(e,n),a.cross(gi);const c=a.lengthSq();return c>0?a.multiplyScalar(1/Math.sqrt(c)):a.set(0,0,0)}static getBarycoord(e,n,r,a,c){gi.subVectors(a,n),Gi.subVectors(r,n),Xu.subVectors(e,n);const u=gi.dot(gi),d=gi.dot(Gi),h=gi.dot(Xu),m=Gi.dot(Gi),_=Gi.dot(Xu),g=u*m-d*d;if(g===0)return c.set(0,0,0),null;const y=1/g,S=(m*h-d*_)*y,E=(u*_-d*h)*y;return c.set(1-S-E,E,S)}static containsPoint(e,n,r,a){return this.getBarycoord(e,n,r,a,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,n,r,a,c,u,d,h){return this.getBarycoord(e,n,r,a,Wi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(c,Wi.x),h.addScaledVector(u,Wi.y),h.addScaledVector(d,Wi.z),h)}static getInterpolatedAttribute(e,n,r,a,c,u){return Ku.setScalar(0),Zu.setScalar(0),Ju.setScalar(0),Ku.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,r),Ju.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Ku,c.x),u.addScaledVector(Zu,c.y),u.addScaledVector(Ju,c.z),u}static isFrontFacing(e,n,r,a){return gi.subVectors(r,n),Gi.subVectors(e,n),gi.cross(Gi).dot(a)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,r,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),gi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ri.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,a,c){return ri.getInterpolation(e,this.a,this.b,this.c,n,r,a,c)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,a=this.b,c=this.c;let u,d;Os.subVectors(a,r),ks.subVectors(c,r),Yu.subVectors(e,r);const h=Os.dot(Yu),m=ks.dot(Yu);if(h<=0&&m<=0)return n.copy(r);qu.subVectors(e,a);const _=Os.dot(qu),g=ks.dot(qu);if(_>=0&&g<=_)return n.copy(a);const y=h*g-_*m;if(y<=0&&h>=0&&_<=0)return u=h/(h-_),n.copy(r).addScaledVector(Os,u);$u.subVectors(e,c);const S=Os.dot($u),E=ks.dot($u);if(E>=0&&S<=E)return n.copy(c);const M=S*m-h*E;if(M<=0&&m>=0&&E<=0)return d=m/(m-E),n.copy(r).addScaledVector(ks,d);const x=_*E-S*g;if(x<=0&&g-_>=0&&S-E>=0)return Am.subVectors(c,a),d=(g-_)/(g-_+(S-E)),n.copy(a).addScaledVector(Am,d);const v=1/(x+M+y);return u=M*v,d=y*v,n.copy(r).addScaledVector(Os,u).addScaledVector(ks,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Qu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class st{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,n),this}setRGB(e,n,r,a=Et.workingColorSpace){return this.r=e,this.g=n,this.b=r,Et.toWorkingColorSpace(this,a),this}setHSL(e,n,r,a=Et.workingColorSpace){if(e=Q_(e,1),n=Un(n,0,1),r=Un(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,u=2*r-c;this.r=Qu(u,c,e+1/3),this.g=Qu(u,c,e),this.b=Qu(u,c,e-1/3)}return Et.toWorkingColorSpace(this,a),this}setStyle(e,n=ii){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=a[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ii){const r=kg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Et.fromWorkingColorSpace(xn.copy(this),e),Math.round(Un(xn.r*255,0,255))*65536+Math.round(Un(xn.g*255,0,255))*256+Math.round(Un(xn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Et.workingColorSpace){Et.fromWorkingColorSpace(xn.copy(this),n);const r=xn.r,a=xn.g,c=xn.b,u=Math.max(r,a,c),d=Math.min(r,a,c);let h,m;const _=(d+u)/2;if(d===u)h=0,m=0;else{const g=u-d;switch(m=_<=.5?g/(u+d):g/(2-u-d),u){case r:h=(a-c)/g+(a<c?6:0);break;case a:h=(c-r)/g+2;break;case c:h=(r-a)/g+4;break}h/=6}return e.h=h,e.s=m,e.l=_,e}getRGB(e,n=Et.workingColorSpace){return Et.fromWorkingColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=ii){Et.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,r=xn.g,a=xn.b;return e!==ii?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,n,r){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+n,Sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Sr),e.getHSL(pl);const r=Fu(Sr.h,pl.h,n),a=Fu(Sr.s,pl.s,n),c=Fu(Sr.l,pl.l,n);return this.setHSL(r,a,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,a=this.b,c=e.elements;return this.r=c[0]*n+c[3]*r+c[6]*a,this.g=c[1]*n+c[4]*r+c[7]*a,this.b=c[2]*n+c[5]*r+c[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new st;st.NAMES=kg;let gx=0;class ss extends no{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ko(),this.name="",this.blending=Ws,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=vd,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(r.blending=this.blending),this.side!==Cr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==gd&&(r.blendSrc=this.blendSrc),this.blendDst!==vd&&(r.blendDst=this.blendDst),this.blendEquation!==Zr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(c){const u=[];for(const d in c){const h=c[d];delete h.metadata,u.push(h)}return u}if(n){const c=a(e.textures),u=a(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const a=n.length;r=new Array(a);for(let c=0;c!==a;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends ss{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=yg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new j,ml=new _t;class Bn{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=um,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let a=0,c=this.itemSize;a<c;a++)this.array[e+a]=n.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)ml.fromBufferAttribute(this,n),ml.applyMatrix3(e),this.setXY(n,ml.x,ml.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix3(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix4(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyNormalMatrix(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.transformDirection(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=ko(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ko(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ko(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ko(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ko(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,a){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),a=Dn(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,n,r,a,c){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),a=Dn(a,this.array),c=Dn(c,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==um&&(e.usage=this.usage),e}}class Bg extends Bn{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class zg extends Bn{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Lt extends Bn{constructor(e,n,r){super(new Float32Array(e),n,r)}}let vx=0;const ni=new zt,ed=new ln,Bs=new j,jn=new Jo,Ho=new Jo,an=new j;class nn extends no{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ig(e)?zg:Bg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new dt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,n,r){return ni.makeTranslation(e,n,r),this.applyMatrix4(ni),this}scale(e,n,r){return ni.makeScale(e,n,r),this.applyMatrix4(ni),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let a=0,c=e.length;a<c;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Lt(r,3))}else{for(let r=0,a=n.count;r<a;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const c=n[r];jn.setFromBufferAttribute(c),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),n)for(let c=0,u=n.length;c<u;c++){const d=n[c];Ho.setFromBufferAttribute(d),this.morphTargetsRelative?(an.addVectors(jn.min,Ho.min),jn.expandByPoint(an),an.addVectors(jn.max,Ho.max),jn.expandByPoint(an)):(jn.expandByPoint(Ho.min),jn.expandByPoint(Ho.max))}jn.getCenter(r);let a=0;for(let c=0,u=e.count;c<u;c++)an.fromBufferAttribute(e,c),a=Math.max(a,r.distanceToSquared(an));if(n)for(let c=0,u=n.length;c<u;c++){const d=n[c],h=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)an.fromBufferAttribute(d,m),h&&(Bs.fromBufferAttribute(e,m),an.add(Bs)),a=Math.max(a,r.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,a=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let k=0;k<r.count;k++)d[k]=new j,h[k]=new j;const m=new j,_=new j,g=new j,y=new _t,S=new _t,E=new _t,M=new j,x=new j;function v(k,b,T){m.fromBufferAttribute(r,k),_.fromBufferAttribute(r,b),g.fromBufferAttribute(r,T),y.fromBufferAttribute(c,k),S.fromBufferAttribute(c,b),E.fromBufferAttribute(c,T),_.sub(m),g.sub(m),S.sub(y),E.sub(y);const B=1/(S.x*E.y-E.x*S.y);isFinite(B)&&(M.copy(_).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(B),x.copy(g).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(B),d[k].add(M),d[b].add(M),d[T].add(M),h[k].add(x),h[b].add(x),h[T].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let k=0,b=L.length;k<b;++k){const T=L[k],B=T.start,ne=T.count;for(let J=B,ce=B+ne;J<ce;J+=3)v(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const P=new j,C=new j,H=new j,F=new j;function D(k){H.fromBufferAttribute(a,k),F.copy(H);const b=d[k];P.copy(b),P.sub(H.multiplyScalar(H.dot(b))).normalize(),C.crossVectors(F,b);const B=C.dot(h[k])<0?-1:1;u.setXYZW(k,P.x,P.y,P.z,B)}for(let k=0,b=L.length;k<b;++k){const T=L[k],B=T.start,ne=T.count;for(let J=B,ce=B+ne;J<ce;J+=3)D(e.getX(J+0)),D(e.getX(J+1)),D(e.getX(J+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Bn(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const a=new j,c=new j,u=new j,d=new j,h=new j,m=new j,_=new j,g=new j;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),M=e.getX(y+1),x=e.getX(y+2);a.fromBufferAttribute(n,E),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),_.subVectors(u,c),g.subVectors(a,c),_.cross(g),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,M),m.fromBufferAttribute(r,x),d.add(_),h.add(_),m.add(_),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let y=0,S=n.count;y<S;y+=3)a.fromBufferAttribute(n,y+0),c.fromBufferAttribute(n,y+1),u.fromBufferAttribute(n,y+2),_.subVectors(u,c),g.subVectors(a,c),_.cross(g),r.setXYZ(y+0,_.x,_.y,_.z),r.setXYZ(y+1,_.x,_.y,_.z),r.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(d,h){const m=d.array,_=d.itemSize,g=d.normalized,y=new m.constructor(h.length*_);let S=0,E=0;for(let M=0,x=h.length;M<x;M++){d.isInterleavedBufferAttribute?S=h[M]*d.data.stride+d.offset:S=h[M]*_;for(let v=0;v<_;v++)y[E++]=m[S++]}return new Bn(y,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new nn,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],m=e(h,r);n.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const h=[],m=c[d];for(let _=0,g=m.length;_<g;_++){const y=m[_],S=e(y,r);h.push(S)}n.morphAttributes[d]=h}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const a={};let c=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],_=[];for(let g=0,y=m.length;g<y;g++){const S=m[g];_.push(S.toJSON(e.data))}_.length>0&&(a[h]=_,c=!0)}c&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const a=e.attributes;for(const m in a){const _=a[m];this.setAttribute(m,_.clone(n))}const c=e.morphAttributes;for(const m in c){const _=[],g=c[m];for(let y=0,S=g.length;y<S;y++)_.push(g[y].clone(n));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,_=u.length;m<_;m++){const g=u[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cm=new zt,jr=new hf,gl=new Qo,Rm=new j,vl=new j,_l=new j,xl=new j,td=new j,yl=new j,bm=new j,Sl=new j;class gt extends ln{constructor(e=new nn,n=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=a.length;c<u;c++){const d=a[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,n){const r=this.geometry,a=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(c&&d){yl.set(0,0,0);for(let h=0,m=c.length;h<m;h++){const _=d[h],g=c[h];_!==0&&(td.fromBufferAttribute(g,e),u?yl.addScaledVector(td,_):yl.addScaledVector(td.sub(n),_))}n.add(yl)}return n}raycast(e,n){const r=this.geometry,a=this.material,c=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),gl.copy(r.boundingSphere),gl.applyMatrix4(c),jr.copy(e.ray).recast(e.near),!(gl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(gl,Rm)===null||jr.origin.distanceToSquared(Rm)>(e.far-e.near)**2))&&(Cm.copy(c).invert(),jr.copy(e.ray).applyMatrix4(Cm),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,jr)))}_computeIntersections(e,n,r){let a;const c=this.geometry,u=this.material,d=c.index,h=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,M=y.length;E<M;E++){const x=y[E],v=u[x.materialIndex],L=Math.max(x.start,S.start),P=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let C=L,H=P;C<H;C+=3){const F=d.getX(C),D=d.getX(C+1),k=d.getX(C+2);a=Ml(this,v,e,r,m,_,g,F,D,k),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=x.materialIndex,n.push(a))}}else{const E=Math.max(0,S.start),M=Math.min(d.count,S.start+S.count);for(let x=E,v=M;x<v;x+=3){const L=d.getX(x),P=d.getX(x+1),C=d.getX(x+2);a=Ml(this,u,e,r,m,_,g,L,P,C),a&&(a.faceIndex=Math.floor(x/3),n.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,M=y.length;E<M;E++){const x=y[E],v=u[x.materialIndex],L=Math.max(x.start,S.start),P=Math.min(h.count,Math.min(x.start+x.count,S.start+S.count));for(let C=L,H=P;C<H;C+=3){const F=C,D=C+1,k=C+2;a=Ml(this,v,e,r,m,_,g,F,D,k),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=x.materialIndex,n.push(a))}}else{const E=Math.max(0,S.start),M=Math.min(h.count,S.start+S.count);for(let x=E,v=M;x<v;x+=3){const L=x,P=x+1,C=x+2;a=Ml(this,u,e,r,m,_,g,L,P,C),a&&(a.faceIndex=Math.floor(x/3),n.push(a))}}}}function _x(s,e,n,r,a,c,u,d){let h;if(e.side===On?h=r.intersectTriangle(u,c,a,!0,d):h=r.intersectTriangle(a,c,u,e.side===Cr,d),h===null)return null;Sl.copy(d),Sl.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(Sl);return m<n.near||m>n.far?null:{distance:m,point:Sl.clone(),object:s}}function Ml(s,e,n,r,a,c,u,d,h,m){s.getVertexPosition(d,vl),s.getVertexPosition(h,_l),s.getVertexPosition(m,xl);const _=_x(s,e,n,r,vl,_l,xl,bm);if(_){const g=new j;ri.getBarycoord(bm,vl,_l,xl,g),a&&(_.uv=ri.getInterpolatedAttribute(a,d,h,m,g,new _t)),c&&(_.uv1=ri.getInterpolatedAttribute(c,d,h,m,g,new _t)),u&&(_.normal=ri.getInterpolatedAttribute(u,d,h,m,g,new j),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const y={a:d,b:h,c:m,normal:new j,materialIndex:0};ri.getNormal(vl,_l,xl,y.normal),_.face=y,_.barycoord=g}return _}class Fn extends nn{constructor(e=1,n=1,r=1,a=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:c,depthSegments:u};const d=this;a=Math.floor(a),c=Math.floor(c),u=Math.floor(u);const h=[],m=[],_=[],g=[];let y=0,S=0;E("z","y","x",-1,-1,r,n,e,u,c,0),E("z","y","x",1,-1,r,n,-e,u,c,1),E("x","z","y",1,1,e,r,n,a,u,2),E("x","z","y",1,-1,e,r,-n,a,u,3),E("x","y","z",1,-1,e,n,r,a,c,4),E("x","y","z",-1,-1,e,n,-r,a,c,5),this.setIndex(h),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(g,2));function E(M,x,v,L,P,C,H,F,D,k,b){const T=C/D,B=H/k,ne=C/2,J=H/2,ce=F/2,fe=D+1,oe=k+1;let ue=0,V=0;const de=new j;for(let $=0;$<oe;$++){const O=$*B-J;for(let te=0;te<fe;te++){const Le=te*T-ne;de[M]=Le*L,de[x]=O*P,de[v]=ce,m.push(de.x,de.y,de.z),de[M]=0,de[x]=0,de[v]=F>0?1:-1,_.push(de.x,de.y,de.z),g.push(te/D),g.push(1-$/k),ue+=1}}for(let $=0;$<k;$++)for(let O=0;O<D;O++){const te=y+O+fe*$,Le=y+O+fe*($+1),K=y+(O+1)+fe*($+1),he=y+(O+1)+fe*$;h.push(te,Le,he),h.push(Le,K,he),V+=6}d.addGroup(S,V,b),S+=V,y+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Js(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const a=s[n][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=a.clone():Array.isArray(a)?e[n][r]=a.slice():e[n][r]=a}}return e}function En(s){const e={};for(let n=0;n<s.length;n++){const r=Js(s[n]);for(const a in r)e[a]=r[a]}return e}function xx(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Vg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const yx={clone:Js,merge:En};var Sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rr extends ss{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sx,this.fragmentShader=Mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?n.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[a]={type:"m4",value:u.toArray()}:n.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Hg extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Yi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new j,Pm=new _t,Lm=new _t;class Tn extends Hg{constructor(e=50,n=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=tf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tf*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,n){return this.getViewBounds(e,Pm,Lm),n.subVectors(Lm,Pm)}setViewOffset(e,n,r,a,c,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(zl*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,c=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;c+=u.offsetX*a/h,n-=u.offsetY*r/m,a*=u.width/h,r*=u.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+a,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const zs=-90,Vs=1;class Ex extends ln{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Tn(zs,Vs,e,n);a.layers=this.layers,this.add(a);const c=new Tn(zs,Vs,e,n);c.layers=this.layers,this.add(c);const u=new Tn(zs,Vs,e,n);u.layers=this.layers,this.add(u);const d=new Tn(zs,Vs,e,n);d.layers=this.layers,this.add(d);const h=new Tn(zs,Vs,e,n);h.layers=this.layers,this.add(h);const m=new Tn(zs,Vs,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,a,c,u,d,h]=n;for(const m of n)this.remove(m);if(e===Yi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Hl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,h,m,_]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(n,c),e.setRenderTarget(r,1,a),e.render(n,u),e.setRenderTarget(r,2,a),e.render(n,d),e.setRenderTarget(r,3,a),e.render(n,h),e.setRenderTarget(r,4,a),e.render(n,m),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,a),e.render(n,_),e.setRenderTarget(g,y,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Gg extends kn{constructor(e,n,r,a,c,u,d,h,m,_){e=e!==void 0?e:[],n=n!==void 0?n:qs,super(e,n,r,a,c,u,d,h,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wx extends rs{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Gg(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ci}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Fn(5,5,5),c=new Rr({name:"CubemapFromEquirect",uniforms:Js(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:On,blending:Tr});c.uniforms.tEquirect.value=n;const u=new gt(a,c),d=n.minFilter;return n.minFilter===es&&(n.minFilter=Ci),new Ex(1,10,this).update(e,u),n.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,n,r,a){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,a);e.setRenderTarget(c)}}const nd=new j,Tx=new j,Ax=new dt;class $r{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const a=nd.subVectors(r,n).cross(Tx.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(nd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/a;return c<0||c>1?null:n.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||Ax.getNormalMatrix(e),a=this.coplanarPoint(nd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new Qo,El=new j;class pf{constructor(e=new $r,n=new $r,r=new $r,a=new $r,c=new $r,u=new $r){this.planes=[e,n,r,a,c,u]}set(e,n,r,a,c,u){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(r),d[3].copy(a),d[4].copy(c),d[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Yi){const r=this.planes,a=e.elements,c=a[0],u=a[1],d=a[2],h=a[3],m=a[4],_=a[5],g=a[6],y=a[7],S=a[8],E=a[9],M=a[10],x=a[11],v=a[12],L=a[13],P=a[14],C=a[15];if(r[0].setComponents(h-c,y-m,x-S,C-v).normalize(),r[1].setComponents(h+c,y+m,x+S,C+v).normalize(),r[2].setComponents(h+u,y+_,x+E,C+L).normalize(),r[3].setComponents(h-u,y-_,x-E,C-L).normalize(),r[4].setComponents(h-d,y-g,x-M,C-P).normalize(),n===Yi)r[5].setComponents(h+d,y+g,x+M,C+P).normalize();else if(n===Hl)r[5].setComponents(d,g,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const n=this.planes,r=e.center,a=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const a=n[r];if(El.x=a.normal.x>0?e.max.x:e.min.x,El.y=a.normal.y>0?e.max.y:e.min.y,El.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wg(){let s=null,e=!1,n=null,r=null;function a(c,u){n(c,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function Cx(s){const e=new WeakMap;function n(d,h){const m=d.array,_=d.usage,g=m.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,h,m){const _=h.array,g=h.updateRanges;if(s.bindBuffer(m,d),g.length===0)s.bufferSubData(m,0,_);else{g.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<g.length;S++){const E=g[y],M=g[S];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++y,g[y]=M)}g.length=y+1;for(let S=0,E=g.length;S<E;S++){const M=g[S];s.bufferSubData(m,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,n(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:a,remove:c,update:u}}class ql extends nn{constructor(e=1,n=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};const c=e/2,u=n/2,d=Math.floor(r),h=Math.floor(a),m=d+1,_=h+1,g=e/d,y=n/h,S=[],E=[],M=[],x=[];for(let v=0;v<_;v++){const L=v*y-u;for(let P=0;P<m;P++){const C=P*g-c;E.push(C,-L,0),M.push(0,0,1),x.push(P/d),x.push(1-v/h)}}for(let v=0;v<h;v++)for(let L=0;L<d;L++){const P=L+m*v,C=L+m*(v+1),H=L+1+m*(v+1),F=L+1+m*v;S.push(P,C,F),S.push(C,H,F)}this.setIndex(S),this.setAttribute("position",new Lt(E,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ql(e.width,e.height,e.widthSegments,e.heightSegments)}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ix=`#ifdef USE_AOMAP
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
#endif`,Ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Hx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,Jx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,yy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Ay=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Cy=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Oy=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pS=`#ifdef USE_SKINNING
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
#endif`,mS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,vS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SS=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,IS=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,US=`#define DISTANCE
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
}`,FS=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,zS=`uniform vec3 diffuse;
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
}`,VS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,jS=`#define MATCAP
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
}`,XS=`#define MATCAP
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
}`,YS=`#define NORMAL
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
}`,qS=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$S=`#define PHONG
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
}`,KS=`#define PHONG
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
}`,ZS=`#define STANDARD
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
}`,JS=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,QS=`#define TOON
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
}`,eM=`#define TOON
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
}`,tM=`uniform float size;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,rM=`uniform vec3 color;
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
}`,sM=`uniform float rotation;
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
}`,oM=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Rx,alphahash_pars_fragment:bx,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Nx,alphatest_pars_fragment:Dx,aomap_fragment:Ix,aomap_pars_fragment:Ux,batching_pars_vertex:Fx,batching_vertex:Ox,begin_vertex:kx,beginnormal_vertex:Bx,bsdfs:zx,iridescence_fragment:Vx,bumpmap_pars_fragment:Hx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:Xx,color_fragment:Yx,color_pars_fragment:qx,color_pars_vertex:$x,color_vertex:Kx,common:Zx,cube_uv_reflection_fragment:Jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:ey,displacementmap_vertex:ty,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:ry,colorspace_pars_fragment:sy,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:yy,envmap_vertex:uy,fog_vertex:dy,fog_pars_vertex:fy,fog_fragment:hy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:_y,lights_pars_begin:xy,lights_toon_fragment:Sy,lights_toon_pars_fragment:My,lights_phong_fragment:Ey,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Cy,lights_fragment_maps:Ry,lights_fragment_end:by,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Dy,map_fragment:Iy,map_pars_fragment:Uy,map_particle_fragment:Fy,map_particle_pars_fragment:Oy,metalnessmap_fragment:ky,metalnessmap_pars_fragment:By,morphinstance_vertex:zy,morphcolor_vertex:Vy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Wy,normal_fragment_begin:jy,normal_fragment_maps:Xy,normal_pars_fragment:Yy,normal_pars_vertex:qy,normal_vertex:$y,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:eS,opaque_fragment:tS,packing:nS,premultiplied_alpha_fragment:iS,project_vertex:rS,dithering_fragment:sS,dithering_pars_fragment:oS,roughnessmap_fragment:aS,roughnessmap_pars_fragment:lS,shadowmap_pars_fragment:cS,shadowmap_pars_vertex:uS,shadowmap_vertex:dS,shadowmask_pars_fragment:fS,skinbase_vertex:hS,skinning_pars_vertex:pS,skinning_vertex:mS,skinnormal_vertex:gS,specularmap_fragment:vS,specularmap_pars_fragment:_S,tonemapping_fragment:xS,tonemapping_pars_fragment:yS,transmission_fragment:SS,transmission_pars_fragment:MS,uv_pars_fragment:ES,uv_pars_vertex:wS,uv_vertex:TS,worldpos_vertex:AS,background_vert:CS,background_frag:RS,backgroundCube_vert:bS,backgroundCube_frag:PS,cube_vert:LS,cube_frag:NS,depth_vert:DS,depth_frag:IS,distanceRGBA_vert:US,distanceRGBA_frag:FS,equirect_vert:OS,equirect_frag:kS,linedashed_vert:BS,linedashed_frag:zS,meshbasic_vert:VS,meshbasic_frag:HS,meshlambert_vert:GS,meshlambert_frag:WS,meshmatcap_vert:jS,meshmatcap_frag:XS,meshnormal_vert:YS,meshnormal_frag:qS,meshphong_vert:$S,meshphong_frag:KS,meshphysical_vert:ZS,meshphysical_frag:JS,meshtoon_vert:QS,meshtoon_frag:eM,points_vert:tM,points_frag:nM,shadow_vert:iM,shadow_frag:rM,sprite_vert:sM,sprite_frag:oM},De={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ti={basic:{uniforms:En([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:En([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:En([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:En([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:En([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:En([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:En([De.points,De.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:En([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:En([De.common,De.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:En([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:En([De.sprite,De.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:En([De.common,De.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:En([De.lights,De.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const wl={r:0,b:0,g:0},Yr=new Ri,aM=new zt;function lM(s,e,n,r,a,c,u){const d=new st(0);let h=c===!0?0:1,m,_,g=null,y=0,S=null;function E(L){let P=L.isScene===!0?L.background:null;return P&&P.isTexture&&(P=(L.backgroundBlurriness>0?n:e).get(P)),P}function M(L){let P=!1;const C=E(L);C===null?v(d,h):C&&C.isColor&&(v(C,1),P=!0);const H=s.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,u):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(L,P){const C=E(P);C&&(C.isCubeTexture||C.mapping===Xl)?(_===void 0&&(_=new gt(new Fn(1,1,1),new Rr({name:"BackgroundCubeMaterial",uniforms:Js(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(H,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),Yr.copy(P.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),_.material.uniforms.envMap.value=C,_.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(aM.makeRotationFromEuler(Yr)),_.material.toneMapped=Et.getTransfer(C.colorSpace)!==Dt,(g!==C||y!==C.version||S!==s.toneMapping)&&(_.material.needsUpdate=!0,g=C,y=C.version,S=s.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new gt(new ql(2,2),new Rr({name:"BackgroundMaterial",uniforms:Js(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Et.getTransfer(C.colorSpace)!==Dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||y!==C.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,g=C,y=C.version,S=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function v(L,P){L.getRGB(wl,Vg(s)),r.buffers.color.setClear(wl.r,wl.g,wl.b,P,u)}return{getClearColor:function(){return d},setClearColor:function(L,P=1){d.set(L),h=P,v(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,v(d,h)},render:M,addToRenderList:x}}function cM(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=y(null);let c=a,u=!1;function d(T,B,ne,J,ce){let fe=!1;const oe=g(J,ne,B);c!==oe&&(c=oe,m(c.object)),fe=S(T,J,ne,ce),fe&&E(T,J,ne,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(fe||u)&&(u=!1,C(T,B,ne,J),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function h(){return s.createVertexArray()}function m(T){return s.bindVertexArray(T)}function _(T){return s.deleteVertexArray(T)}function g(T,B,ne){const J=ne.wireframe===!0;let ce=r[T.id];ce===void 0&&(ce={},r[T.id]=ce);let fe=ce[B.id];fe===void 0&&(fe={},ce[B.id]=fe);let oe=fe[J];return oe===void 0&&(oe=y(h()),fe[J]=oe),oe}function y(T){const B=[],ne=[],J=[];for(let ce=0;ce<n;ce++)B[ce]=0,ne[ce]=0,J[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ne,attributeDivisors:J,object:T,attributes:{},index:null}}function S(T,B,ne,J){const ce=c.attributes,fe=B.attributes;let oe=0;const ue=ne.getAttributes();for(const V in ue)if(ue[V].location>=0){const $=ce[V];let O=fe[V];if(O===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),$===void 0||$.attribute!==O||O&&$.data!==O.data)return!0;oe++}return c.attributesNum!==oe||c.index!==J}function E(T,B,ne,J){const ce={},fe=B.attributes;let oe=0;const ue=ne.getAttributes();for(const V in ue)if(ue[V].location>=0){let $=fe[V];$===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&($=T.instanceColor));const O={};O.attribute=$,$&&$.data&&(O.data=$.data),ce[V]=O,oe++}c.attributes=ce,c.attributesNum=oe,c.index=J}function M(){const T=c.newAttributes;for(let B=0,ne=T.length;B<ne;B++)T[B]=0}function x(T){v(T,0)}function v(T,B){const ne=c.newAttributes,J=c.enabledAttributes,ce=c.attributeDivisors;ne[T]=1,J[T]===0&&(s.enableVertexAttribArray(T),J[T]=1),ce[T]!==B&&(s.vertexAttribDivisor(T,B),ce[T]=B)}function L(){const T=c.newAttributes,B=c.enabledAttributes;for(let ne=0,J=B.length;ne<J;ne++)B[ne]!==T[ne]&&(s.disableVertexAttribArray(ne),B[ne]=0)}function P(T,B,ne,J,ce,fe,oe){oe===!0?s.vertexAttribIPointer(T,B,ne,ce,fe):s.vertexAttribPointer(T,B,ne,J,ce,fe)}function C(T,B,ne,J){M();const ce=J.attributes,fe=ne.getAttributes(),oe=B.defaultAttributeValues;for(const ue in fe){const V=fe[ue];if(V.location>=0){let de=ce[ue];if(de===void 0&&(ue==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),ue==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),de!==void 0){const $=de.normalized,O=de.itemSize,te=e.get(de);if(te===void 0)continue;const Le=te.buffer,K=te.type,he=te.bytesPerElement,Se=K===s.INT||K===s.UNSIGNED_INT||de.gpuType===af;if(de.isInterleavedBufferAttribute){const le=de.data,Me=le.stride,Re=de.offset;if(le.isInstancedInterleavedBuffer){for(let qe=0;qe<V.locationSize;qe++)v(V.location+qe,le.meshPerAttribute);T.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let qe=0;qe<V.locationSize;qe++)x(V.location+qe);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let qe=0;qe<V.locationSize;qe++)P(V.location+qe,O/V.locationSize,K,$,Me*he,(Re+O/V.locationSize*qe)*he,Se)}else{if(de.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)v(V.location+le,de.meshPerAttribute);T.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let le=0;le<V.locationSize;le++)x(V.location+le);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let le=0;le<V.locationSize;le++)P(V.location+le,O/V.locationSize,K,$,O*he,O/V.locationSize*le*he,Se)}}else if(oe!==void 0){const $=oe[ue];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(V.location,$);break;case 3:s.vertexAttrib3fv(V.location,$);break;case 4:s.vertexAttrib4fv(V.location,$);break;default:s.vertexAttrib1fv(V.location,$)}}}}L()}function H(){k();for(const T in r){const B=r[T];for(const ne in B){const J=B[ne];for(const ce in J)_(J[ce].object),delete J[ce];delete B[ne]}delete r[T]}}function F(T){if(r[T.id]===void 0)return;const B=r[T.id];for(const ne in B){const J=B[ne];for(const ce in J)_(J[ce].object),delete J[ce];delete B[ne]}delete r[T.id]}function D(T){for(const B in r){const ne=r[B];if(ne[T.id]===void 0)continue;const J=ne[T.id];for(const ce in J)_(J[ce].object),delete J[ce];delete ne[T.id]}}function k(){b(),u=!0,c!==a&&(c=a,m(c.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:k,resetDefaultState:b,dispose:H,releaseStatesOfGeometry:F,releaseStatesOfProgram:D,initAttributes:M,enableAttribute:x,disableUnusedAttributes:L}}function uM(s,e,n){let r;function a(m){r=m}function c(m,_){s.drawArrays(r,m,_),n.update(_,r,1)}function u(m,_,g){g!==0&&(s.drawArraysInstanced(r,m,_,g),n.update(_,r,g))}function d(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,g);let S=0;for(let E=0;E<g;E++)S+=_[E];n.update(S,r,1)}function h(m,_,g,y){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)u(m[E],_[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,_,0,y,0,g);let E=0;for(let M=0;M<g;M++)E+=_[M]*y[M];n.update(E,r,1)}}this.setMode=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function dM(s,e,n,r){let a;function c(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(D){return!(D!==vi&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(D){const k=D===$o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Ki&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Xi&&!k)}function h(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const _=h(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:C,vertexTextures:H,maxSamples:F}}function fM(s){const e=this;let n=null,r=0,a=!1,c=!1;const u=new $r,d=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const S=g.length!==0||y||r!==0||a;return a=y,r=g.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,y){n=_(g,y,0)},this.setState=function(g,y,S){const E=g.clippingPlanes,M=g.clipIntersection,x=g.clipShadows,v=s.get(g);if(!a||E===null||E.length===0||c&&!x)c?_(null):m();else{const L=c?0:r,P=L*4;let C=v.clippingState||null;h.value=C,C=_(E,y,P,S);for(let H=0;H!==P;++H)C[H]=n[H];v.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=L}};function m(){h.value!==n&&(h.value=n,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(g,y,S,E){const M=g!==null?g.length:0;let x=null;if(M!==0){if(x=h.value,E!==!0||x===null){const v=S+M*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(x===null||x.length<v)&&(x=new Float32Array(v));for(let P=0,C=S;P!==M;++P,C+=4)u.copy(g[P]).applyMatrix4(L,d),u.normal.toArray(x,C),x[C+3]=u.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function hM(s){let e=new WeakMap;function n(u,d){return d===Td?u.mapping=qs:d===Ad&&(u.mapping=$s),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Td||d===Ad)if(e.has(u)){const h=e.get(u).texture;return n(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new wx(h.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",a),n(m.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class jg extends Hg{constructor(e=-1,n=1,r=1,a=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,a,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let c=r-e,u=r+e,d=a+n,h=a-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,u=c+m*this.view.width,d-=_*this.view.offsetY,h=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Gs=4,Nm=[.125,.215,.35,.446,.526,.582],Jr=20,id=new jg,Dm=new st;let rd=null,sd=0,od=0,ad=!1;const Kr=(1+Math.sqrt(5))/2,Hs=1/Kr,Im=[new j(-Kr,Hs,0),new j(Kr,Hs,0),new j(-Hs,0,Kr),new j(Hs,0,Kr),new j(0,Kr,-Hs),new j(0,Kr,Hs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class Um{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,a=100){rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,a,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=km(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,sd,od),this._renderer.xr.enabled=ad,e.scissorTest=!1,Tl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:$o,format:vi,colorSpace:to,depthBuffer:!1},a=Fm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fm(e,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pM(c)),this._blurMaterial=mM(c,e,n)}return a}_compileMaterial(e){const n=new gt(this._lodPlanes[0],e);this._renderer.compile(n,id)}_sceneToCubeUV(e,n,r,a){const d=new Tn(90,1,n,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,y=_.toneMapping;_.getClearColor(Dm),_.toneMapping=Ar,_.autoClear=!1;const S=new Xn({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),E=new gt(new Fn,S);let M=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,M=!0):(S.color.copy(Dm),M=!0);for(let v=0;v<6;v++){const L=v%3;L===0?(d.up.set(0,h[v],0),d.lookAt(m[v],0,0)):L===1?(d.up.set(0,0,h[v]),d.lookAt(0,m[v],0)):(d.up.set(0,h[v],0),d.lookAt(0,0,m[v]));const P=this._cubeSize;Tl(a,L*P,v>2?P:0,P,P),_.setRenderTarget(a),M&&_.render(E,d),_.render(e,d)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=y,_.autoClear=g,e.background=x}_textureToCubeUV(e,n){const r=this._renderer,a=e.mapping===qs||e.mapping===$s;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=km()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Om());const c=a?this._cubemapMaterial:this._equirectMaterial,u=new gt(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const h=this._cubeSize;Tl(n,0,0,3*h,2*h),r.setRenderTarget(n),r.render(u,id)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let c=1;c<a;c++){const u=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Im[(a-c-1)%Im.length];this._blur(e,c-1,c,u,d)}n.autoClear=r}_blur(e,n,r,a,c){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,a,"latitudinal",c),this._halfBlur(u,e,r,r,a,"longitudinal",c)}_halfBlur(e,n,r,a,c,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new gt(this._lodPlanes[a],m),y=m.uniforms,S=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Jr-1),M=c/E,x=isFinite(c)?1+Math.floor(_*M):Jr;x>Jr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Jr}`);const v=[];let L=0;for(let D=0;D<Jr;++D){const k=D/M,b=Math.exp(-k*k/2);v.push(b),D===0?L+=b:D<x&&(L+=2*b)}for(let D=0;D<v.length;D++)v[D]=v[D]/L;y.envMap.value=e.texture,y.samples.value=x,y.weights.value=v,y.latitudinal.value=u==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:P}=this;y.dTheta.value=E,y.mipInt.value=P-r;const C=this._sizeLods[a],H=3*C*(a>P-Gs?a-P+Gs:0),F=4*(this._cubeSize-C);Tl(n,H,F,3*C,2*C),h.setRenderTarget(n),h.render(g,id)}}function pM(s){const e=[],n=[],r=[];let a=s;const c=s-Gs+1+Nm.length;for(let u=0;u<c;u++){const d=Math.pow(2,a);n.push(d);let h=1/d;u>s-Gs?h=Nm[u-s+Gs-1]:u===0&&(h=0),r.push(h);const m=1/(d-2),_=-m,g=1+m,y=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,E=6,M=3,x=2,v=1,L=new Float32Array(M*E*S),P=new Float32Array(x*E*S),C=new Float32Array(v*E*S);for(let F=0;F<S;F++){const D=F%3*2/3-1,k=F>2?0:-1,b=[D,k,0,D+2/3,k,0,D+2/3,k+1,0,D,k,0,D+2/3,k+1,0,D,k+1,0];L.set(b,M*E*F),P.set(y,x*E*F);const T=[F,F,F,F,F,F];C.set(T,v*E*F)}const H=new nn;H.setAttribute("position",new Bn(L,M)),H.setAttribute("uv",new Bn(P,x)),H.setAttribute("faceIndex",new Bn(C,v)),e.push(H),a>Gs&&a--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Fm(s,e,n){const r=new rs(s,e,n);return r.texture.mapping=Xl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Tl(s,e,n,r,a){s.viewport.set(e,n,r,a),s.scissor.set(e,n,r,a)}function mM(s,e,n){const r=new Float32Array(Jr),a=new j(0,1,0);return new Rr({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Om(){return new Rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function km(){return new Rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function gM(s){let e=new WeakMap,n=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===Td||h===Ad,_=h===qs||h===$s;if(m||_){let g=e.get(d);const y=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return n===null&&(n=new Um(s)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&a(S)?(n===null&&(n=new Um(s)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function a(d){let h=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function vM(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const a=n(r);return a===null&&jo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function _M(s,e,n,r){const a={},c=new WeakMap;function u(g){const y=g.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const M=y.morphAttributes[E];for(let x=0,v=M.length;x<v;x++)e.remove(M[x])}y.removeEventListener("dispose",u),delete a[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function d(g,y){return a[y.id]===!0||(y.addEventListener("dispose",u),a[y.id]=!0,n.memory.geometries++),y}function h(g){const y=g.attributes;for(const E in y)e.update(y[E],s.ARRAY_BUFFER);const S=g.morphAttributes;for(const E in S){const M=S[E];for(let x=0,v=M.length;x<v;x++)e.update(M[x],s.ARRAY_BUFFER)}}function m(g){const y=[],S=g.index,E=g.attributes.position;let M=0;if(S!==null){const L=S.array;M=S.version;for(let P=0,C=L.length;P<C;P+=3){const H=L[P+0],F=L[P+1],D=L[P+2];y.push(H,F,F,D,D,H)}}else if(E!==void 0){const L=E.array;M=E.version;for(let P=0,C=L.length/3-1;P<C;P+=3){const H=P+0,F=P+1,D=P+2;y.push(H,F,F,D,D,H)}}else return;const x=new(Ig(y)?zg:Bg)(y,1);x.version=M;const v=c.get(g);v&&e.remove(v),c.set(g,x)}function _(g){const y=c.get(g);if(y){const S=g.index;S!==null&&y.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:h,getWireframeAttribute:_}}function xM(s,e,n){let r;function a(y){r=y}let c,u;function d(y){c=y.type,u=y.bytesPerElement}function h(y,S){s.drawElements(r,S,c,y*u),n.update(S,r,1)}function m(y,S,E){E!==0&&(s.drawElementsInstanced(r,S,c,y*u,E),n.update(S,r,E))}function _(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,y,0,E);let x=0;for(let v=0;v<E;v++)x+=S[v];n.update(x,r,1)}function g(y,S,E,M){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<y.length;v++)m(y[v]/u,S[v],M[v]);else{x.multiDrawElementsInstancedWEBGL(r,S,0,c,y,0,M,0,E);let v=0;for(let L=0;L<E;L++)v+=S[L]*M[L];n.update(v,r,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function yM(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,d){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=d*(c/3);break;case s.LINES:n.lines+=d*(c/2);break;case s.LINE_STRIP:n.lines+=d*(c-1);break;case s.LINE_LOOP:n.lines+=d*c;break;case s.POINTS:n.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:r}}function SM(s,e,n){const r=new WeakMap,a=new It;function c(u,d,h){const m=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let y=r.get(d);if(y===void 0||y.count!==g){let T=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",T)};var S=T;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),M===!0&&(C=2),x===!0&&(C=3);let H=d.attributes.position.count*C,F=1;H>e.maxTextureSize&&(F=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const D=new Float32Array(H*F*4*g),k=new Fg(D,H,F,g);k.type=Xi,k.needsUpdate=!0;const b=C*4;for(let B=0;B<g;B++){const ne=v[B],J=L[B],ce=P[B],fe=H*F*4*B;for(let oe=0;oe<ne.count;oe++){const ue=oe*b;E===!0&&(a.fromBufferAttribute(ne,oe),D[fe+ue+0]=a.x,D[fe+ue+1]=a.y,D[fe+ue+2]=a.z,D[fe+ue+3]=0),M===!0&&(a.fromBufferAttribute(J,oe),D[fe+ue+4]=a.x,D[fe+ue+5]=a.y,D[fe+ue+6]=a.z,D[fe+ue+7]=0),x===!0&&(a.fromBufferAttribute(ce,oe),D[fe+ue+8]=a.x,D[fe+ue+9]=a.y,D[fe+ue+10]=a.z,D[fe+ue+11]=ce.itemSize===4?a.w:1)}}y={count:g,texture:k,size:new _t(H,F)},r.set(d,y),d.addEventListener("dispose",T)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let E=0;for(let x=0;x<m.length;x++)E+=m[x];const M=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",M),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,n),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:c}}function MM(s,e,n,r){let a=new WeakMap;function c(h){const m=r.render.frame,_=h.geometry,g=e.get(h,_);if(a.get(g)!==m&&(e.update(g),a.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==m&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const y=h.skeleton;a.get(y)!==m&&(y.update(),a.set(y,m))}return g}function u(){a=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:u}}class Xg extends kn{constructor(e,n,r,a,c,u,d,h,m,_=js){if(_!==js&&_!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===js&&(r=is),r===void 0&&_===Zs&&(r=Ks),super(null,a,c,u,d,h,_,r,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=d!==void 0?d:_i,this.minFilter=h!==void 0?h:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Yg=new kn,Bm=new Xg(1,1),qg=new Fg,$g=new lx,Kg=new Gg,zm=[],Vm=[],Hm=new Float32Array(16),Gm=new Float32Array(9),Wm=new Float32Array(4);function io(s,e,n){const r=s[0];if(r<=0||r>0)return s;const a=e*n;let c=zm[a];if(c===void 0&&(c=new Float32Array(a),zm[a]=c),e!==0){r.toArray(c,0);for(let u=1,d=0;u!==e;++u)d+=n,s[u].toArray(c,d)}return c}function en(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function tn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function $l(s,e){let n=Vm[e];n===void 0&&(n=new Int32Array(e),Vm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function EM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function wM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;s.uniform2fv(this.addr,e),tn(n,e)}}function TM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(en(n,e))return;s.uniform3fv(this.addr,e),tn(n,e)}}function AM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;s.uniform4fv(this.addr,e),tn(n,e)}}function CM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(en(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(en(n,r))return;Wm.set(r),s.uniformMatrix2fv(this.addr,!1,Wm),tn(n,r)}}function RM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(en(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(en(n,r))return;Gm.set(r),s.uniformMatrix3fv(this.addr,!1,Gm),tn(n,r)}}function bM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(en(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(en(n,r))return;Hm.set(r),s.uniformMatrix4fv(this.addr,!1,Hm),tn(n,r)}}function PM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function LM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;s.uniform2iv(this.addr,e),tn(n,e)}}function NM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;s.uniform3iv(this.addr,e),tn(n,e)}}function DM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;s.uniform4iv(this.addr,e),tn(n,e)}}function IM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function UM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;s.uniform2uiv(this.addr,e),tn(n,e)}}function FM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;s.uniform3uiv(this.addr,e),tn(n,e)}}function OM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;s.uniform4uiv(this.addr,e),tn(n,e)}}function kM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let c;this.type===s.SAMPLER_2D_SHADOW?(Bm.compareFunction=Dg,c=Bm):c=Yg,n.setTexture2D(e||c,a)}function BM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture3D(e||$g,a)}function zM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTextureCube(e||Kg,a)}function VM(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture2DArray(e||qg,a)}function HM(s){switch(s){case 5126:return EM;case 35664:return wM;case 35665:return TM;case 35666:return AM;case 35674:return CM;case 35675:return RM;case 35676:return bM;case 5124:case 35670:return PM;case 35667:case 35671:return LM;case 35668:case 35672:return NM;case 35669:case 35673:return DM;case 5125:return IM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return VM}}function GM(s,e){s.uniform1fv(this.addr,e)}function WM(s,e){const n=io(e,this.size,2);s.uniform2fv(this.addr,n)}function jM(s,e){const n=io(e,this.size,3);s.uniform3fv(this.addr,n)}function XM(s,e){const n=io(e,this.size,4);s.uniform4fv(this.addr,n)}function YM(s,e){const n=io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function qM(s,e){const n=io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function $M(s,e){const n=io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function KM(s,e){s.uniform1iv(this.addr,e)}function ZM(s,e){s.uniform2iv(this.addr,e)}function JM(s,e){s.uniform3iv(this.addr,e)}function QM(s,e){s.uniform4iv(this.addr,e)}function e1(s,e){s.uniform1uiv(this.addr,e)}function t1(s,e){s.uniform2uiv(this.addr,e)}function n1(s,e){s.uniform3uiv(this.addr,e)}function i1(s,e){s.uniform4uiv(this.addr,e)}function r1(s,e,n){const r=this.cache,a=e.length,c=$l(n,a);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let u=0;u!==a;++u)n.setTexture2D(e[u]||Yg,c[u])}function s1(s,e,n){const r=this.cache,a=e.length,c=$l(n,a);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let u=0;u!==a;++u)n.setTexture3D(e[u]||$g,c[u])}function o1(s,e,n){const r=this.cache,a=e.length,c=$l(n,a);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let u=0;u!==a;++u)n.setTextureCube(e[u]||Kg,c[u])}function a1(s,e,n){const r=this.cache,a=e.length,c=$l(n,a);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let u=0;u!==a;++u)n.setTexture2DArray(e[u]||qg,c[u])}function l1(s){switch(s){case 5126:return GM;case 35664:return WM;case 35665:return jM;case 35666:return XM;case 35674:return YM;case 35675:return qM;case 35676:return $M;case 5124:case 35670:return KM;case 35667:case 35671:return ZM;case 35668:case 35672:return JM;case 35669:case 35673:return QM;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}class c1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=HM(n.type)}}class u1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=l1(n.type)}}class d1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const a=this.seq;for(let c=0,u=a.length;c!==u;++c){const d=a[c];d.setValue(e,n[d.id],r)}}}const ld=/(\w+)(\])?(\[|\.)?/g;function jm(s,e){s.seq.push(e),s.map[e.id]=e}function f1(s,e,n){const r=s.name,a=r.length;for(ld.lastIndex=0;;){const c=ld.exec(r),u=ld.lastIndex;let d=c[1];const h=c[2]==="]",m=c[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===a){jm(n,m===void 0?new c1(d,s,e):new u1(d,s,e));break}else{let g=n.map[d];g===void 0&&(g=new d1(d),jm(n,g)),n=g}}}class Vl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const c=e.getActiveUniform(n,a),u=e.getUniformLocation(n,c.name);f1(c,u,this)}}setValue(e,n,r,a){const c=this.map[n];c!==void 0&&c.setValue(e,r,a)}setOptional(e,n,r){const a=n[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,n,r,a){for(let c=0,u=n.length;c!==u;++c){const d=n[c],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,n){const r=[];for(let a=0,c=e.length;a!==c;++a){const u=e[a];u.id in n&&r.push(u)}return r}}function Xm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const h1=37297;let p1=0;function m1(s,e){const n=s.split(`
`),r=[],a=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let u=a;u<c;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${n[u]}`)}return r.join(`
`)}const Ym=new dt;function g1(s){Et._getMatrix(Ym,Et.workingColorSpace,s);const e=`mat3( ${Ym.elements.map(n=>n.toFixed(4))} )`;switch(Et.getTransfer(s)){case Yl:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qm(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const u=parseInt(c[1]);return n.toUpperCase()+`

`+a+`

`+m1(s.getShaderSource(e),u)}else return a}function v1(s,e){const n=g1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function _1(s,e){let n;switch(e){case U_:n="Linear";break;case F_:n="Reinhard";break;case O_:n="Cineon";break;case k_:n="ACESFilmic";break;case z_:n="AgX";break;case V_:n="Neutral";break;case B_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Al=new j;function x1(){Et.getLuminanceCoefficients(Al);const s=Al.x.toFixed(4),e=Al.y.toFixed(4),n=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function S1(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function M1(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const c=s.getActiveAttrib(e,a),u=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),n[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:d}}return n}function Xo(s){return s!==""}function $m(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Km(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(s){return s.replace(E1,T1)}const w1=new Map;function T1(s,e){let n=ht[e];if(n===void 0){const r=w1.get(e);if(r!==void 0)n=ht[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return nf(n)}const A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(s){return s.replace(A1,C1)}function C1(s,e,n,r){let a="";for(let c=parseInt(e);c<parseInt(n);c++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return a}function Jm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===p_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function b1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case $s:e="ENVMAP_TYPE_CUBE";break;case Xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function L1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yg:e="ENVMAP_BLENDING_MULTIPLY";break;case D_:e="ENVMAP_BLENDING_MIX";break;case I_:e="ENVMAP_BLENDING_ADD";break}return e}function N1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function D1(s,e,n,r){const a=s.getContext(),c=n.defines;let u=n.vertexShader,d=n.fragmentShader;const h=R1(n),m=b1(n),_=P1(n),g=L1(n),y=N1(n),S=y1(n),E=S1(c),M=a.createProgram();let x,v,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Xo).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Xo).join(`
`),v.length>0&&(v+=`
`)):(x=[Jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),v=[Jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+_:"",n.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ar?"#define TONE_MAPPING":"",n.toneMapping!==Ar?ht.tonemapping_pars_fragment:"",n.toneMapping!==Ar?_1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,v1("linearToOutputTexel",n.outputColorSpace),x1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xo).join(`
`)),u=nf(u),u=$m(u,n),u=Km(u,n),d=nf(d),d=$m(d,n),d=Km(d,n),u=Zm(u),d=Zm(d),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",n.glslVersion===dm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===dm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=L+x+u,C=L+v+d,H=Xm(a,a.VERTEX_SHADER,P),F=Xm(a,a.FRAGMENT_SHADER,C);a.attachShader(M,H),a.attachShader(M,F),n.index0AttributeName!==void 0?a.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function D(B){if(s.debug.checkShaderErrors){const ne=a.getProgramInfoLog(M).trim(),J=a.getShaderInfoLog(H).trim(),ce=a.getShaderInfoLog(F).trim();let fe=!0,oe=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(fe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,M,H,F);else{const ue=qm(a,H,"vertex"),V=qm(a,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ne+`
`+ue+`
`+V)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(J===""||ce==="")&&(oe=!1);oe&&(B.diagnostics={runnable:fe,programLog:ne,vertexShader:{log:J,prefix:x},fragmentShader:{log:ce,prefix:v}})}a.deleteShader(H),a.deleteShader(F),k=new Vl(a,M),b=M1(a,M)}let k;this.getUniforms=function(){return k===void 0&&D(this),k};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(M,h1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=H,this.fragmentShader=F,this}let I1=0;class U1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(n),c=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new F1(e),n.set(e,r)),r}}class F1{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}}function O1(s,e,n,r,a,c,u){const d=new Og,h=new U1,m=new Set,_=[],g=a.logarithmicDepthBuffer,y=a.vertexTextures;let S=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return m.add(b),b===0?"uv":`uv${b}`}function x(b,T,B,ne,J){const ce=ne.fog,fe=J.geometry,oe=b.isMeshStandardMaterial?ne.environment:null,ue=(b.isMeshStandardMaterial?n:e).get(b.envMap||oe),V=ue&&ue.mapping===Xl?ue.image.height:null,de=E[b.type];b.precision!==null&&(S=a.getMaxPrecision(b.precision),S!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead."));const $=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,O=$!==void 0?$.length:0;let te=0;fe.morphAttributes.position!==void 0&&(te=1),fe.morphAttributes.normal!==void 0&&(te=2),fe.morphAttributes.color!==void 0&&(te=3);let Le,K,he,Se;if(de){const mt=Ti[de];Le=mt.vertexShader,K=mt.fragmentShader}else Le=b.vertexShader,K=b.fragmentShader,h.update(b),he=h.getVertexShaderID(b),Se=h.getFragmentShaderID(b);const le=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Re=J.isInstancedMesh===!0,qe=J.isBatchedMesh===!0,wt=!!b.map,ct=!!b.matcap,Rt=!!ue,X=!!b.aoMap,Xt=!!b.lightMap,at=!!b.bumpMap,ft=!!b.normalMap,Ke=!!b.displacementMap,Tt=!!b.emissiveMap,Xe=!!b.metalnessMap,N=!!b.roughnessMap,A=b.anisotropy>0,Q=b.clearcoat>0,ve=b.dispersion>0,_e=b.iridescence>0,me=b.sheen>0,Be=b.transmission>0,Pe=A&&!!b.anisotropyMap,Ie=Q&&!!b.clearcoatMap,ot=Q&&!!b.clearcoatNormalMap,Ee=Q&&!!b.clearcoatRoughnessMap,Fe=_e&&!!b.iridescenceMap,Ze=_e&&!!b.iridescenceThicknessMap,Je=me&&!!b.sheenColorMap,Oe=me&&!!b.sheenRoughnessMap,ut=!!b.specularMap,tt=!!b.specularColorMap,St=!!b.specularIntensityMap,W=Be&&!!b.transmissionMap,be=Be&&!!b.thicknessMap,ae=!!b.gradientMap,ge=!!b.alphaMap,Ne=b.alphaTest>0,pe=!!b.alphaHash,$e=!!b.extensions;let yt=Ar;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(yt=s.toneMapping);const Ft={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:K,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:qe,batchingColor:qe&&J._colorsTexture!==null,instancing:Re,instancingColor:Re&&J.instanceColor!==null,instancingMorph:Re&&J.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:to,alphaToCoverage:!!b.alphaToCoverage,map:wt,matcap:ct,envMap:Rt,envMapMode:Rt&&ue.mapping,envMapCubeUVHeight:V,aoMap:X,lightMap:Xt,bumpMap:at,normalMap:ft,displacementMap:y&&Ke,emissiveMap:Tt,normalMapObjectSpace:ft&&b.normalMapType===j_,normalMapTangentSpace:ft&&b.normalMapType===Ng,metalnessMap:Xe,roughnessMap:N,anisotropy:A,anisotropyMap:Pe,clearcoat:Q,clearcoatMap:Ie,clearcoatNormalMap:ot,clearcoatRoughnessMap:Ee,dispersion:ve,iridescence:_e,iridescenceMap:Fe,iridescenceThicknessMap:Ze,sheen:me,sheenColorMap:Je,sheenRoughnessMap:Oe,specularMap:ut,specularColorMap:tt,specularIntensityMap:St,transmission:Be,transmissionMap:W,thicknessMap:be,gradientMap:ae,opaque:b.transparent===!1&&b.blending===Ws&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ne,alphaHash:pe,combine:b.combine,mapUv:wt&&M(b.map.channel),aoMapUv:X&&M(b.aoMap.channel),lightMapUv:Xt&&M(b.lightMap.channel),bumpMapUv:at&&M(b.bumpMap.channel),normalMapUv:ft&&M(b.normalMap.channel),displacementMapUv:Ke&&M(b.displacementMap.channel),emissiveMapUv:Tt&&M(b.emissiveMap.channel),metalnessMapUv:Xe&&M(b.metalnessMap.channel),roughnessMapUv:N&&M(b.roughnessMap.channel),anisotropyMapUv:Pe&&M(b.anisotropyMap.channel),clearcoatMapUv:Ie&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&M(b.sheenRoughnessMap.channel),specularMapUv:ut&&M(b.specularMap.channel),specularColorMapUv:tt&&M(b.specularColorMap.channel),specularIntensityMapUv:St&&M(b.specularIntensityMap.channel),transmissionMapUv:W&&M(b.transmissionMap.channel),thicknessMapUv:be&&M(b.thicknessMap.channel),alphaMapUv:ge&&M(b.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(ft||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!fe.attributes.uv&&(wt||ge),fog:!!ce,useFog:b.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Me,skinning:J.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:wt&&b.map.isVideoTexture===!0&&Et.getTransfer(b.map.colorSpace)===Dt,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&Et.getTransfer(b.emissiveMap.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ai,flipSided:b.side===On,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ft.vertexUv1s=m.has(1),Ft.vertexUv2s=m.has(2),Ft.vertexUv3s=m.has(3),m.clear(),Ft}function v(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const B in b.defines)T.push(B),T.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(L(T,b),P(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function L(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function P(b,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),b.push(d.mask)}function C(b){const T=E[b.type];let B;if(T){const ne=Ti[T];B=yx.clone(ne.uniforms)}else B=b.uniforms;return B}function H(b,T){let B;for(let ne=0,J=_.length;ne<J;ne++){const ce=_[ne];if(ce.cacheKey===T){B=ce,++B.usedTimes;break}}return B===void 0&&(B=new D1(s,T,b,c),_.push(B)),B}function F(b){if(--b.usedTimes===0){const T=_.indexOf(b);_[T]=_[_.length-1],_.pop(),b.destroy()}}function D(b){h.remove(b)}function k(){h.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:C,acquireProgram:H,releaseProgram:F,releaseShaderCache:D,programs:_,dispose:k}}function k1(){let s=new WeakMap;function e(u){return s.has(u)}function n(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,h){s.get(u)[d]=h}function c(){s=new WeakMap}return{has:e,get:n,remove:r,update:a,dispose:c}}function B1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function eg(){const s=[];let e=0;const n=[],r=[],a=[];function c(){e=0,n.length=0,r.length=0,a.length=0}function u(g,y,S,E,M,x){let v=s[e];return v===void 0?(v={id:g.id,object:g,geometry:y,material:S,groupOrder:E,renderOrder:g.renderOrder,z:M,group:x},s[e]=v):(v.id=g.id,v.object=g,v.geometry=y,v.material=S,v.groupOrder=E,v.renderOrder=g.renderOrder,v.z=M,v.group=x),e++,v}function d(g,y,S,E,M,x){const v=u(g,y,S,E,M,x);S.transmission>0?r.push(v):S.transparent===!0?a.push(v):n.push(v)}function h(g,y,S,E,M,x){const v=u(g,y,S,E,M,x);S.transmission>0?r.unshift(v):S.transparent===!0?a.unshift(v):n.unshift(v)}function m(g,y){n.length>1&&n.sort(g||B1),r.length>1&&r.sort(y||Qm),a.length>1&&a.sort(y||Qm)}function _(){for(let g=e,y=s.length;g<y;g++){const S=s[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:r,transparent:a,init:c,push:d,unshift:h,finish:_,sort:m}}function z1(){let s=new WeakMap;function e(r,a){const c=s.get(r);let u;return c===void 0?(u=new eg,s.set(r,[u])):a>=c.length?(u=new eg,c.push(u)):u=c[a],u}function n(){s=new WeakMap}return{get:e,dispose:n}}function V1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new j,color:new st};break;case"SpotLight":n={position:new j,direction:new j,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=n,n}}}function H1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let G1=0;function W1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function j1(s){const e=new V1,n=H1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new j);const a=new j,c=new zt,u=new zt;function d(m){let _=0,g=0,y=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let S=0,E=0,M=0,x=0,v=0,L=0,P=0,C=0,H=0,F=0,D=0;m.sort(W1);for(let b=0,T=m.length;b<T;b++){const B=m[b],ne=B.color,J=B.intensity,ce=B.distance,fe=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)_+=ne.r*J,g+=ne.g*J,y+=ne.b*J;else if(B.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(B.sh.coefficients[oe],J);D++}else if(B.isDirectionalLight){const oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ue=B.shadow,V=n.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=fe,r.directionalShadowMatrix[S]=B.shadow.matrix,L++}r.directional[S]=oe,S++}else if(B.isSpotLight){const oe=e.get(B);oe.position.setFromMatrixPosition(B.matrixWorld),oe.color.copy(ne).multiplyScalar(J),oe.distance=ce,oe.coneCos=Math.cos(B.angle),oe.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),oe.decay=B.decay,r.spot[M]=oe;const ue=B.shadow;if(B.map&&(r.spotLightMap[H]=B.map,H++,ue.updateMatrices(B),B.castShadow&&F++),r.spotLightMatrix[M]=ue.matrix,B.castShadow){const V=n.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.spotShadow[M]=V,r.spotShadowMap[M]=fe,C++}M++}else if(B.isRectAreaLight){const oe=e.get(B);oe.color.copy(ne).multiplyScalar(J),oe.halfWidth.set(B.width*.5,0,0),oe.halfHeight.set(0,B.height*.5,0),r.rectArea[x]=oe,x++}else if(B.isPointLight){const oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),oe.distance=B.distance,oe.decay=B.decay,B.castShadow){const ue=B.shadow,V=n.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,V.shadowCameraNear=ue.camera.near,V.shadowCameraFar=ue.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=fe,r.pointShadowMatrix[E]=B.shadow.matrix,P++}r.point[E]=oe,E++}else if(B.isHemisphereLight){const oe=e.get(B);oe.skyColor.copy(B.color).multiplyScalar(J),oe.groundColor.copy(B.groundColor).multiplyScalar(J),r.hemi[v]=oe,v++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=y;const k=r.hash;(k.directionalLength!==S||k.pointLength!==E||k.spotLength!==M||k.rectAreaLength!==x||k.hemiLength!==v||k.numDirectionalShadows!==L||k.numPointShadows!==P||k.numSpotShadows!==C||k.numSpotMaps!==H||k.numLightProbes!==D)&&(r.directional.length=S,r.spot.length=M,r.rectArea.length=x,r.point.length=E,r.hemi.length=v,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=C+H-F,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=D,k.directionalLength=S,k.pointLength=E,k.spotLength=M,k.rectAreaLength=x,k.hemiLength=v,k.numDirectionalShadows=L,k.numPointShadows=P,k.numSpotShadows=C,k.numSpotMaps=H,k.numLightProbes=D,r.version=G1++)}function h(m,_){let g=0,y=0,S=0,E=0,M=0;const x=_.matrixWorldInverse;for(let v=0,L=m.length;v<L;v++){const P=m[v];if(P.isDirectionalLight){const C=r.directional[g];C.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(x),g++}else if(P.isSpotLight){const C=r.spot[S];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(x),S++}else if(P.isRectAreaLight){const C=r.rectArea[E];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),u.identity(),c.copy(P.matrixWorld),c.premultiply(x),u.extractRotation(c),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),E++}else if(P.isPointLight){const C=r.point[y];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),y++}else if(P.isHemisphereLight){const C=r.hemi[M];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(x),M++}}}return{setup:d,setupView:h,state:r}}function tg(s){const e=new j1(s),n=[],r=[];function a(_){m.camera=_,n.length=0,r.length=0}function c(_){n.push(_)}function u(_){r.push(_)}function d(){e.setup(n)}function h(_){e.setupView(n,_)}const m={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:h,pushLight:c,pushShadow:u}}function X1(s){let e=new WeakMap;function n(a,c=0){const u=e.get(a);let d;return u===void 0?(d=new tg(s),e.set(a,[d])):c>=u.length?(d=new tg(s),u.push(d)):d=u[c],d}function r(){e=new WeakMap}return{get:n,dispose:r}}class Y1 extends ss{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class q1 extends ss{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function Z1(s,e,n){let r=new pf;const a=new _t,c=new _t,u=new It,d=new Y1({depthPacking:W_}),h=new q1,m={},_=n.maxTextureSize,g={[Cr]:On,[On]:Cr,[Ai]:Ai},y=new Rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:$1,fragmentShader:K1}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new nn;E.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new gt(E,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xg;let v=this.type;this.render=function(F,D,k){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||F.length===0)return;const b=s.getRenderTarget(),T=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),ne=s.state;ne.setBlending(Tr),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const J=v!==ji&&this.type===ji,ce=v===ji&&this.type!==ji;for(let fe=0,oe=F.length;fe<oe;fe++){const ue=F[fe],V=ue.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const de=V.getFrameExtents();if(a.multiply(de),c.copy(V.mapSize),(a.x>_||a.y>_)&&(a.x>_&&(c.x=Math.floor(_/de.x),a.x=c.x*de.x,V.mapSize.x=c.x),a.y>_&&(c.y=Math.floor(_/de.y),a.y=c.y*de.y,V.mapSize.y=c.y)),V.map===null||J===!0||ce===!0){const O=this.type!==ji?{minFilter:_i,magFilter:_i}:{};V.map!==null&&V.map.dispose(),V.map=new rs(a.x,a.y,O),V.map.texture.name=ue.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const $=V.getViewportCount();for(let O=0;O<$;O++){const te=V.getViewport(O);u.set(c.x*te.x,c.y*te.y,c.x*te.z,c.y*te.w),ne.viewport(u),V.updateMatrices(ue,O),r=V.getFrustum(),C(D,k,V.camera,ue,this.type)}V.isPointLightShadow!==!0&&this.type===ji&&L(V,k),V.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(b,T,B)};function L(F,D){const k=e.update(M);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,S.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new rs(a.x,a.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(D,null,k,y,M,null),S.uniforms.shadow_pass.value=F.mapPass.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(D,null,k,S,M,null)}function P(F,D,k,b){let T=null;const B=k.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)T=B;else if(T=k.isPointLight===!0?h:d,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const ne=T.uuid,J=D.uuid;let ce=m[ne];ce===void 0&&(ce={},m[ne]=ce);let fe=ce[J];fe===void 0&&(fe=T.clone(),ce[J]=fe,D.addEventListener("dispose",H)),T=fe}if(T.visible=D.visible,T.wireframe=D.wireframe,b===ji?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:g[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const ne=s.properties.get(T);ne.light=k}return T}function C(F,D,k,b,T){if(F.visible===!1)return;if(F.layers.test(D.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&T===ji)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld);const J=e.update(F),ce=F.material;if(Array.isArray(ce)){const fe=J.groups;for(let oe=0,ue=fe.length;oe<ue;oe++){const V=fe[oe],de=ce[V.materialIndex];if(de&&de.visible){const $=P(F,de,b,T);F.onBeforeShadow(s,F,D,k,J,$,V),s.renderBufferDirect(k,null,J,$,F,V),F.onAfterShadow(s,F,D,k,J,$,V)}}}else if(ce.visible){const fe=P(F,ce,b,T);F.onBeforeShadow(s,F,D,k,J,fe,null),s.renderBufferDirect(k,null,J,fe,F,null),F.onAfterShadow(s,F,D,k,J,fe,null)}}const ne=F.children;for(let J=0,ce=ne.length;J<ce;J++)C(ne[J],D,k,b,T)}function H(F){F.target.removeEventListener("dispose",H);for(const k in m){const b=m[k],T=F.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}const J1={[_d]:xd,[yd]:Ed,[Sd]:wd,[Ys]:Md,[xd]:_d,[Ed]:yd,[wd]:Sd,[Md]:Ys};function Q1(s,e){function n(){let W=!1;const be=new It;let ae=null;const ge=new It(0,0,0,0);return{setMask:function(Ne){ae!==Ne&&!W&&(s.colorMask(Ne,Ne,Ne,Ne),ae=Ne)},setLocked:function(Ne){W=Ne},setClear:function(Ne,pe,$e,yt,Ft){Ft===!0&&(Ne*=yt,pe*=yt,$e*=yt),be.set(Ne,pe,$e,yt),ge.equals(be)===!1&&(s.clearColor(Ne,pe,$e,yt),ge.copy(be))},reset:function(){W=!1,ae=null,ge.set(-1,0,0,0)}}}function r(){let W=!1,be=!1,ae=null,ge=null,Ne=null;return{setReversed:function(pe){if(be!==pe){const $e=e.get("EXT_clip_control");be?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const yt=Ne;Ne=null,this.setClear(yt)}be=pe},getReversed:function(){return be},setTest:function(pe){pe?le(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(pe){ae!==pe&&!W&&(s.depthMask(pe),ae=pe)},setFunc:function(pe){if(be&&(pe=J1[pe]),ge!==pe){switch(pe){case _d:s.depthFunc(s.NEVER);break;case xd:s.depthFunc(s.ALWAYS);break;case yd:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case Sd:s.depthFunc(s.EQUAL);break;case Md:s.depthFunc(s.GEQUAL);break;case Ed:s.depthFunc(s.GREATER);break;case wd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=pe}},setLocked:function(pe){W=pe},setClear:function(pe){Ne!==pe&&(be&&(pe=1-pe),s.clearDepth(pe),Ne=pe)},reset:function(){W=!1,ae=null,ge=null,Ne=null,be=!1}}}function a(){let W=!1,be=null,ae=null,ge=null,Ne=null,pe=null,$e=null,yt=null,Ft=null;return{setTest:function(mt){W||(mt?le(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(mt){be!==mt&&!W&&(s.stencilMask(mt),be=mt)},setFunc:function(mt,cn,Kt){(ae!==mt||ge!==cn||Ne!==Kt)&&(s.stencilFunc(mt,cn,Kt),ae=mt,ge=cn,Ne=Kt)},setOp:function(mt,cn,Kt){(pe!==mt||$e!==cn||yt!==Kt)&&(s.stencilOp(mt,cn,Kt),pe=mt,$e=cn,yt=Kt)},setLocked:function(mt){W=mt},setClear:function(mt){Ft!==mt&&(s.clearStencil(mt),Ft=mt)},reset:function(){W=!1,be=null,ae=null,ge=null,Ne=null,pe=null,$e=null,yt=null,Ft=null}}}const c=new n,u=new r,d=new a,h=new WeakMap,m=new WeakMap;let _={},g={},y=new WeakMap,S=[],E=null,M=!1,x=null,v=null,L=null,P=null,C=null,H=null,F=null,D=new st(0,0,0),k=0,b=!1,T=null,B=null,ne=null,J=null,ce=null;const fe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,ue=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(V)[1]),oe=ue>=1):V.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),oe=ue>=2);let de=null,$={};const O=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),Le=new It().fromArray(O),K=new It().fromArray(te);function he(W,be,ae,ge){const Ne=new Uint8Array(4),pe=s.createTexture();s.bindTexture(W,pe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<ae;$e++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(be+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return pe}const Se={};Se[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),le(s.DEPTH_TEST),u.setFunc(Ys),at(!1),ft(sm),le(s.CULL_FACE),X(Tr);function le(W){_[W]!==!0&&(s.enable(W),_[W]=!0)}function Me(W){_[W]!==!1&&(s.disable(W),_[W]=!1)}function Re(W,be){return g[W]!==be?(s.bindFramebuffer(W,be),g[W]=be,W===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=be),W===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=be),!0):!1}function qe(W,be){let ae=S,ge=!1;if(W){ae=y.get(be),ae===void 0&&(ae=[],y.set(be,ae));const Ne=W.textures;if(ae.length!==Ne.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,$e=Ne.length;pe<$e;pe++)ae[pe]=s.COLOR_ATTACHMENT0+pe;ae.length=Ne.length,ge=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ae)}function wt(W){return E!==W?(s.useProgram(W),E=W,!0):!1}const ct={[Zr]:s.FUNC_ADD,[g_]:s.FUNC_SUBTRACT,[v_]:s.FUNC_REVERSE_SUBTRACT};ct[__]=s.MIN,ct[x_]=s.MAX;const Rt={[y_]:s.ZERO,[S_]:s.ONE,[M_]:s.SRC_COLOR,[gd]:s.SRC_ALPHA,[R_]:s.SRC_ALPHA_SATURATE,[A_]:s.DST_COLOR,[w_]:s.DST_ALPHA,[E_]:s.ONE_MINUS_SRC_COLOR,[vd]:s.ONE_MINUS_SRC_ALPHA,[C_]:s.ONE_MINUS_DST_COLOR,[T_]:s.ONE_MINUS_DST_ALPHA,[b_]:s.CONSTANT_COLOR,[P_]:s.ONE_MINUS_CONSTANT_COLOR,[L_]:s.CONSTANT_ALPHA,[N_]:s.ONE_MINUS_CONSTANT_ALPHA};function X(W,be,ae,ge,Ne,pe,$e,yt,Ft,mt){if(W===Tr){M===!0&&(Me(s.BLEND),M=!1);return}if(M===!1&&(le(s.BLEND),M=!0),W!==m_){if(W!==x||mt!==b){if((v!==Zr||C!==Zr)&&(s.blendEquation(s.FUNC_ADD),v=Zr,C=Zr),mt)switch(W){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case om:s.blendFunc(s.ONE,s.ONE);break;case am:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case om:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case am:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}L=null,P=null,H=null,F=null,D.set(0,0,0),k=0,x=W,b=mt}return}Ne=Ne||be,pe=pe||ae,$e=$e||ge,(be!==v||Ne!==C)&&(s.blendEquationSeparate(ct[be],ct[Ne]),v=be,C=Ne),(ae!==L||ge!==P||pe!==H||$e!==F)&&(s.blendFuncSeparate(Rt[ae],Rt[ge],Rt[pe],Rt[$e]),L=ae,P=ge,H=pe,F=$e),(yt.equals(D)===!1||Ft!==k)&&(s.blendColor(yt.r,yt.g,yt.b,Ft),D.copy(yt),k=Ft),x=W,b=!1}function Xt(W,be){W.side===Ai?Me(s.CULL_FACE):le(s.CULL_FACE);let ae=W.side===On;be&&(ae=!ae),at(ae),W.blending===Ws&&W.transparent===!1?X(Tr):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),c.setMask(W.colorWrite);const ge=W.stencilWrite;d.setTest(ge),ge&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Tt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(W){T!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),T=W)}function ft(W){W!==f_?(le(s.CULL_FACE),W!==B&&(W===sm?s.cullFace(s.BACK):W===h_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),B=W}function Ke(W){W!==ne&&(oe&&s.lineWidth(W),ne=W)}function Tt(W,be,ae){W?(le(s.POLYGON_OFFSET_FILL),(J!==be||ce!==ae)&&(s.polygonOffset(be,ae),J=be,ce=ae)):Me(s.POLYGON_OFFSET_FILL)}function Xe(W){W?le(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function N(W){W===void 0&&(W=s.TEXTURE0+fe-1),de!==W&&(s.activeTexture(W),de=W)}function A(W,be,ae){ae===void 0&&(de===null?ae=s.TEXTURE0+fe-1:ae=de);let ge=$[ae];ge===void 0&&(ge={type:void 0,texture:void 0},$[ae]=ge),(ge.type!==W||ge.texture!==be)&&(de!==ae&&(s.activeTexture(ae),de=ae),s.bindTexture(W,be||Se[W]),ge.type=W,ge.texture=be)}function Q(){const W=$[de];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ve(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Je(W){Le.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Le.copy(W))}function Oe(W){K.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function ut(W,be){let ae=m.get(be);ae===void 0&&(ae=new WeakMap,m.set(be,ae));let ge=ae.get(W);ge===void 0&&(ge=s.getUniformBlockIndex(be,W.name),ae.set(W,ge))}function tt(W,be){const ge=m.get(be).get(W);h.get(be)!==ge&&(s.uniformBlockBinding(be,ge,W.__bindingPointIndex),h.set(be,ge))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},de=null,$={},g={},y=new WeakMap,S=[],E=null,M=!1,x=null,v=null,L=null,P=null,C=null,H=null,F=null,D=new st(0,0,0),k=0,b=!1,T=null,B=null,ne=null,J=null,ce=null,Le.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:le,disable:Me,bindFramebuffer:Re,drawBuffers:qe,useProgram:wt,setBlending:X,setMaterial:Xt,setFlipSided:at,setCullFace:ft,setLineWidth:Ke,setPolygonOffset:Tt,setScissorTest:Xe,activeTexture:N,bindTexture:A,unbindTexture:Q,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:Fe,texImage3D:Ze,updateUBOMapping:ut,uniformBlockBinding:tt,texStorage2D:ot,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:Be,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ie,scissor:Je,viewport:Oe,reset:St}}function ng(s,e,n,r){const a=eE(r);switch(n){case Tg:return s*e;case Cg:return s*e;case Rg:return s*e*2;case bg:return s*e/a.components*a.byteLength;case uf:return s*e/a.components*a.byteLength;case Pg:return s*e*2/a.components*a.byteLength;case df:return s*e*2/a.components*a.byteLength;case Ag:return s*e*3/a.components*a.byteLength;case vi:return s*e*4/a.components*a.byteLength;case ff:return s*e*4/a.components*a.byteLength;case Ul:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Nd:return Math.max(s,16)*Math.max(e,8)/4;case bd:case Ld:return Math.max(s,8)*Math.max(e,8)/2;case Dd:case Id:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ud:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case jd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $d:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Kd:case Zd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Lg:case Jd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qd:case ef:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function eE(s){switch(s){case Ki:case Mg:return{byteLength:1,components:1};case qo:case Eg:case $o:return{byteLength:2,components:1};case lf:case cf:return{byteLength:2,components:4};case is:case af:case Xi:return{byteLength:4,components:1};case wg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function tE(s,e,n,r,a,c,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new _t,_=new WeakMap;let g;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,A){return S?new OffscreenCanvas(N,A):Gl("canvas")}function M(N,A,Q){let ve=1;const _e=Xe(N);if((_e.width>Q||_e.height>Q)&&(ve=Q/Math.max(_e.width,_e.height)),ve<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const me=Math.floor(ve*_e.width),Be=Math.floor(ve*_e.height);g===void 0&&(g=E(me,Be));const Pe=A?E(me,Be):g;return Pe.width=me,Pe.height=Be,Pe.getContext("2d").drawImage(N,0,0,me,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+me+"x"+Be+")."),Pe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),N;return N}function x(N){return N.generateMipmaps}function v(N){s.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(N,A,Q,ve,_e=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let me=A;if(A===s.RED&&(Q===s.FLOAT&&(me=s.R32F),Q===s.HALF_FLOAT&&(me=s.R16F),Q===s.UNSIGNED_BYTE&&(me=s.R8)),A===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(me=s.R8UI),Q===s.UNSIGNED_SHORT&&(me=s.R16UI),Q===s.UNSIGNED_INT&&(me=s.R32UI),Q===s.BYTE&&(me=s.R8I),Q===s.SHORT&&(me=s.R16I),Q===s.INT&&(me=s.R32I)),A===s.RG&&(Q===s.FLOAT&&(me=s.RG32F),Q===s.HALF_FLOAT&&(me=s.RG16F),Q===s.UNSIGNED_BYTE&&(me=s.RG8)),A===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(me=s.RG8UI),Q===s.UNSIGNED_SHORT&&(me=s.RG16UI),Q===s.UNSIGNED_INT&&(me=s.RG32UI),Q===s.BYTE&&(me=s.RG8I),Q===s.SHORT&&(me=s.RG16I),Q===s.INT&&(me=s.RG32I)),A===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(me=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(me=s.RGB16UI),Q===s.UNSIGNED_INT&&(me=s.RGB32UI),Q===s.BYTE&&(me=s.RGB8I),Q===s.SHORT&&(me=s.RGB16I),Q===s.INT&&(me=s.RGB32I)),A===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),Q===s.UNSIGNED_INT&&(me=s.RGBA32UI),Q===s.BYTE&&(me=s.RGBA8I),Q===s.SHORT&&(me=s.RGBA16I),Q===s.INT&&(me=s.RGBA32I)),A===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),A===s.RGBA){const Be=_e?Yl:Et.getTransfer(ve);Q===s.FLOAT&&(me=s.RGBA32F),Q===s.HALF_FLOAT&&(me=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(me=Be===Dt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function C(N,A){let Q;return N?A===null||A===is||A===Ks?Q=s.DEPTH24_STENCIL8:A===Xi?Q=s.DEPTH32F_STENCIL8:A===qo&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===is||A===Ks?Q=s.DEPTH_COMPONENT24:A===Xi?Q=s.DEPTH_COMPONENT32F:A===qo&&(Q=s.DEPTH_COMPONENT16),Q}function H(N,A){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==_i&&N.minFilter!==Ci?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function F(N){const A=N.target;A.removeEventListener("dispose",F),k(A),A.isVideoTexture&&_.delete(A)}function D(N){const A=N.target;A.removeEventListener("dispose",D),T(A)}function k(N){const A=r.get(N);if(A.__webglInit===void 0)return;const Q=N.source,ve=y.get(Q);if(ve){const _e=ve[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&b(N),Object.keys(ve).length===0&&y.delete(Q)}r.remove(N)}function b(N){const A=r.get(N);s.deleteTexture(A.__webglTexture);const Q=N.source,ve=y.get(Q);delete ve[A.__cacheKey],u.memory.textures--}function T(N){const A=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(A.__webglFramebuffer[ve]))for(let _e=0;_e<A.__webglFramebuffer[ve].length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[ve][_e]);else s.deleteFramebuffer(A.__webglFramebuffer[ve]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ve])}else{if(Array.isArray(A.__webglFramebuffer))for(let ve=0;ve<A.__webglFramebuffer.length;ve++)s.deleteFramebuffer(A.__webglFramebuffer[ve]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ve=0;ve<A.__webglColorRenderbuffer.length;ve++)A.__webglColorRenderbuffer[ve]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ve]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Q=N.textures;for(let ve=0,_e=Q.length;ve<_e;ve++){const me=r.get(Q[ve]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),u.memory.textures--),r.remove(Q[ve])}r.remove(N)}let B=0;function ne(){B=0}function J(){const N=B;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),B+=1,N}function ce(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function fe(N,A){const Q=r.get(N);if(N.isVideoTexture&&Ke(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const ve=N.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Q,N,A);return}}n.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+A)}function oe(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){K(Q,N,A);return}n.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+A)}function ue(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){K(Q,N,A);return}n.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+A)}function V(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){he(Q,N,A);return}n.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+A)}const de={[Cd]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[Rd]:s.MIRRORED_REPEAT},$={[_i]:s.NEAREST,[H_]:s.NEAREST_MIPMAP_NEAREST,[ol]:s.NEAREST_MIPMAP_LINEAR,[Ci]:s.LINEAR,[Uu]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},O={[X_]:s.NEVER,[J_]:s.ALWAYS,[Y_]:s.LESS,[Dg]:s.LEQUAL,[q_]:s.EQUAL,[Z_]:s.GEQUAL,[$_]:s.GREATER,[K_]:s.NOTEQUAL};function te(N,A){if(A.type===Xi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ci||A.magFilter===Uu||A.magFilter===ol||A.magFilter===es||A.minFilter===Ci||A.minFilter===Uu||A.minFilter===ol||A.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,de[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,de[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,de[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,$[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,O[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_i||A.minFilter!==ol&&A.minFilter!==es||A.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Le(N,A){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",F));const ve=A.source;let _e=y.get(ve);_e===void 0&&(_e={},y.set(ve,_e));const me=ce(A);if(me!==N.__cacheKey){_e[me]===void 0&&(_e[me]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),_e[me].usedTimes++;const Be=_e[N.__cacheKey];Be!==void 0&&(_e[N.__cacheKey].usedTimes--,Be.usedTimes===0&&b(A)),N.__cacheKey=me,N.__webglTexture=_e[me].texture}return Q}function K(N,A,Q){let ve=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=s.TEXTURE_3D);const _e=Le(N,A),me=A.source;n.bindTexture(ve,N.__webglTexture,s.TEXTURE0+Q);const Be=r.get(me);if(me.version!==Be.__version||_e===!0){n.activeTexture(s.TEXTURE0+Q);const Pe=Et.getPrimaries(Et.workingColorSpace),Ie=A.colorSpace===Er?null:Et.getPrimaries(A.colorSpace),ot=A.colorSpace===Er||Pe===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ee=M(A.image,!1,a.maxTextureSize);Ee=Tt(A,Ee);const Fe=c.convert(A.format,A.colorSpace),Ze=c.convert(A.type);let Je=P(A.internalFormat,Fe,Ze,A.colorSpace,A.isVideoTexture);te(ve,A);let Oe;const ut=A.mipmaps,tt=A.isVideoTexture!==!0,St=Be.__version===void 0||_e===!0,W=me.dataReady,be=H(A,Ee);if(A.isDepthTexture)Je=C(A.format===Zs,A.type),St&&(tt?n.texStorage2D(s.TEXTURE_2D,1,Je,Ee.width,Ee.height):n.texImage2D(s.TEXTURE_2D,0,Je,Ee.width,Ee.height,0,Fe,Ze,null));else if(A.isDataTexture)if(ut.length>0){tt&&St&&n.texStorage2D(s.TEXTURE_2D,be,Je,ut[0].width,ut[0].height);for(let ae=0,ge=ut.length;ae<ge;ae++)Oe=ut[ae],tt?W&&n.texSubImage2D(s.TEXTURE_2D,ae,0,0,Oe.width,Oe.height,Fe,Ze,Oe.data):n.texImage2D(s.TEXTURE_2D,ae,Je,Oe.width,Oe.height,0,Fe,Ze,Oe.data);A.generateMipmaps=!1}else tt?(St&&n.texStorage2D(s.TEXTURE_2D,be,Je,Ee.width,Ee.height),W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Fe,Ze,Ee.data)):n.texImage2D(s.TEXTURE_2D,0,Je,Ee.width,Ee.height,0,Fe,Ze,Ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){tt&&St&&n.texStorage3D(s.TEXTURE_2D_ARRAY,be,Je,ut[0].width,ut[0].height,Ee.depth);for(let ae=0,ge=ut.length;ae<ge;ae++)if(Oe=ut[ae],A.format!==vi)if(Fe!==null)if(tt){if(W)if(A.layerUpdates.size>0){const Ne=ng(Oe.width,Oe.height,A.format,A.type);for(const pe of A.layerUpdates){const $e=Oe.data.subarray(pe*Ne/Oe.data.BYTES_PER_ELEMENT,(pe+1)*Ne/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,pe,Oe.width,Oe.height,1,Fe,$e)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,Oe.width,Oe.height,Ee.depth,Fe,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,Je,Oe.width,Oe.height,Ee.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?W&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,Oe.width,Oe.height,Ee.depth,Fe,Ze,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,ae,Je,Oe.width,Oe.height,Ee.depth,0,Fe,Ze,Oe.data)}else{tt&&St&&n.texStorage2D(s.TEXTURE_2D,be,Je,ut[0].width,ut[0].height);for(let ae=0,ge=ut.length;ae<ge;ae++)Oe=ut[ae],A.format!==vi?Fe!==null?tt?W&&n.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,Oe.width,Oe.height,Fe,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,ae,Je,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?W&&n.texSubImage2D(s.TEXTURE_2D,ae,0,0,Oe.width,Oe.height,Fe,Ze,Oe.data):n.texImage2D(s.TEXTURE_2D,ae,Je,Oe.width,Oe.height,0,Fe,Ze,Oe.data)}else if(A.isDataArrayTexture)if(tt){if(St&&n.texStorage3D(s.TEXTURE_2D_ARRAY,be,Je,Ee.width,Ee.height,Ee.depth),W)if(A.layerUpdates.size>0){const ae=ng(Ee.width,Ee.height,A.format,A.type);for(const ge of A.layerUpdates){const Ne=Ee.data.subarray(ge*ae/Ee.data.BYTES_PER_ELEMENT,(ge+1)*ae/Ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,Ee.width,Ee.height,1,Fe,Ze,Ne)}A.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,Ze,Ee.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,Ee.width,Ee.height,Ee.depth,0,Fe,Ze,Ee.data);else if(A.isData3DTexture)tt?(St&&n.texStorage3D(s.TEXTURE_3D,be,Je,Ee.width,Ee.height,Ee.depth),W&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,Ze,Ee.data)):n.texImage3D(s.TEXTURE_3D,0,Je,Ee.width,Ee.height,Ee.depth,0,Fe,Ze,Ee.data);else if(A.isFramebufferTexture){if(St)if(tt)n.texStorage2D(s.TEXTURE_2D,be,Je,Ee.width,Ee.height);else{let ae=Ee.width,ge=Ee.height;for(let Ne=0;Ne<be;Ne++)n.texImage2D(s.TEXTURE_2D,Ne,Je,ae,ge,0,Fe,Ze,null),ae>>=1,ge>>=1}}else if(ut.length>0){if(tt&&St){const ae=Xe(ut[0]);n.texStorage2D(s.TEXTURE_2D,be,Je,ae.width,ae.height)}for(let ae=0,ge=ut.length;ae<ge;ae++)Oe=ut[ae],tt?W&&n.texSubImage2D(s.TEXTURE_2D,ae,0,0,Fe,Ze,Oe):n.texImage2D(s.TEXTURE_2D,ae,Je,Fe,Ze,Oe);A.generateMipmaps=!1}else if(tt){if(St){const ae=Xe(Ee);n.texStorage2D(s.TEXTURE_2D,be,Je,ae.width,ae.height)}W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,Ze,Ee)}else n.texImage2D(s.TEXTURE_2D,0,Je,Fe,Ze,Ee);x(A)&&v(ve),Be.__version=me.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function he(N,A,Q){if(A.image.length!==6)return;const ve=Le(N,A),_e=A.source;n.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Q);const me=r.get(_e);if(_e.version!==me.__version||ve===!0){n.activeTexture(s.TEXTURE0+Q);const Be=Et.getPrimaries(Et.workingColorSpace),Pe=A.colorSpace===Er?null:Et.getPrimaries(A.colorSpace),Ie=A.colorSpace===Er||Be===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const ot=A.isCompressedTexture||A.image[0].isCompressedTexture,Ee=A.image[0]&&A.image[0].isDataTexture,Fe=[];for(let ge=0;ge<6;ge++)!ot&&!Ee?Fe[ge]=M(A.image[ge],!0,a.maxCubemapSize):Fe[ge]=Ee?A.image[ge].image:A.image[ge],Fe[ge]=Tt(A,Fe[ge]);const Ze=Fe[0],Je=c.convert(A.format,A.colorSpace),Oe=c.convert(A.type),ut=P(A.internalFormat,Je,Oe,A.colorSpace),tt=A.isVideoTexture!==!0,St=me.__version===void 0||ve===!0,W=_e.dataReady;let be=H(A,Ze);te(s.TEXTURE_CUBE_MAP,A);let ae;if(ot){tt&&St&&n.texStorage2D(s.TEXTURE_CUBE_MAP,be,ut,Ze.width,Ze.height);for(let ge=0;ge<6;ge++){ae=Fe[ge].mipmaps;for(let Ne=0;Ne<ae.length;Ne++){const pe=ae[Ne];A.format!==vi?Je!==null?tt?W&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,pe.width,pe.height,Je,pe.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,ut,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,pe.width,pe.height,Je,Oe,pe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,ut,pe.width,pe.height,0,Je,Oe,pe.data)}}}else{if(ae=A.mipmaps,tt&&St){ae.length>0&&be++;const ge=Xe(Fe[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,be,ut,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ee){tt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Fe[ge].width,Fe[ge].height,Je,Oe,Fe[ge].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ut,Fe[ge].width,Fe[ge].height,0,Je,Oe,Fe[ge].data);for(let Ne=0;Ne<ae.length;Ne++){const $e=ae[Ne].image[ge].image;tt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,$e.width,$e.height,Je,Oe,$e.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,ut,$e.width,$e.height,0,Je,Oe,$e.data)}}else{tt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Je,Oe,Fe[ge]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ut,Je,Oe,Fe[ge]);for(let Ne=0;Ne<ae.length;Ne++){const pe=ae[Ne];tt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,Je,Oe,pe.image[ge]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,ut,Je,Oe,pe.image[ge])}}}x(A)&&v(s.TEXTURE_CUBE_MAP),me.__version=_e.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Se(N,A,Q,ve,_e,me){const Be=c.convert(Q.format,Q.colorSpace),Pe=c.convert(Q.type),Ie=P(Q.internalFormat,Be,Pe,Q.colorSpace),ot=r.get(A),Ee=r.get(Q);if(Ee.__renderTarget=A,!ot.__hasExternalTextures){const Fe=Math.max(1,A.width>>me),Ze=Math.max(1,A.height>>me);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?n.texImage3D(_e,me,Ie,Fe,Ze,A.depth,0,Be,Pe,null):n.texImage2D(_e,me,Ie,Fe,Ze,0,Be,Pe,null)}n.bindFramebuffer(s.FRAMEBUFFER,N),ft(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,_e,Ee.__webglTexture,0,at(A)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,_e,Ee.__webglTexture,me),n.bindFramebuffer(s.FRAMEBUFFER,null)}function le(N,A,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const ve=A.depthTexture,_e=ve&&ve.isDepthTexture?ve.type:null,me=C(A.stencilBuffer,_e),Be=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=at(A);ft(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,me,A.width,A.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,N)}else{const ve=A.textures;for(let _e=0;_e<ve.length;_e++){const me=ve[_e],Be=c.convert(me.format,me.colorSpace),Pe=c.convert(me.type),Ie=P(me.internalFormat,Be,Pe,me.colorSpace),ot=at(A);Q&&ft(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Ie,A.width,A.height):ft(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,Ie,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=r.get(A.depthTexture);ve.__renderTarget=A,(!ve.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),fe(A.depthTexture,0);const _e=ve.__webglTexture,me=at(A);if(A.depthTexture.format===js)ft(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(A.depthTexture.format===Zs)ft(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Re(N){const A=r.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const ve=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ve){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ve.removeEventListener("dispose",_e)};ve.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=ve}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Me(A.__webglFramebuffer,N)}else if(Q){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]===void 0)A.__webglDepthbuffer[ve]=s.createRenderbuffer(),le(A.__webglDepthbuffer[ve],N,!1);else{const _e=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,me)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),le(A.__webglDepthbuffer,N,!1);else{const ve=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,_e)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(N,A,Q){const ve=r.get(N);A!==void 0&&Se(ve.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Re(N)}function wt(N){const A=N.texture,Q=r.get(N),ve=r.get(A);N.addEventListener("dispose",D);const _e=N.textures,me=N.isWebGLCubeRenderTarget===!0,Be=_e.length>1;if(Be||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=A.version,u.memory.textures++),me){Q.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[Pe]=[];for(let Ie=0;Ie<A.mipmaps.length;Ie++)Q.__webglFramebuffer[Pe][Ie]=s.createFramebuffer()}else Q.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Pe=0;Pe<A.mipmaps.length;Pe++)Q.__webglFramebuffer[Pe]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Be)for(let Pe=0,Ie=_e.length;Pe<Ie;Pe++){const ot=r.get(_e[Pe]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&ft(N)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Pe=0;Pe<_e.length;Pe++){const Ie=_e[Pe];Q.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Pe]);const ot=c.convert(Ie.format,Ie.colorSpace),Ee=c.convert(Ie.type),Fe=P(Ie.internalFormat,ot,Ee,Ie.colorSpace,N.isXRRenderTarget===!0),Ze=at(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Fe,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),le(Q.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){n.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),te(s.TEXTURE_CUBE_MAP,A);for(let Pe=0;Pe<6;Pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ie=0;Ie<A.mipmaps.length;Ie++)Se(Q.__webglFramebuffer[Pe][Ie],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ie);else Se(Q.__webglFramebuffer[Pe],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);x(A)&&v(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Be){for(let Pe=0,Ie=_e.length;Pe<Ie;Pe++){const ot=_e[Pe],Ee=r.get(ot);n.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),te(s.TEXTURE_2D,ot),Se(Q.__webglFramebuffer,N,ot,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),x(ot)&&v(s.TEXTURE_2D)}n.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pe=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Pe,ve.__webglTexture),te(Pe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ie=0;Ie<A.mipmaps.length;Ie++)Se(Q.__webglFramebuffer[Ie],N,A,s.COLOR_ATTACHMENT0,Pe,Ie);else Se(Q.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,Pe,0);x(A)&&v(Pe),n.unbindTexture()}N.depthBuffer&&Re(N)}function ct(N){const A=N.textures;for(let Q=0,ve=A.length;Q<ve;Q++){const _e=A[Q];if(x(_e)){const me=L(N),Be=r.get(_e).__webglTexture;n.bindTexture(me,Be),v(me),n.unbindTexture()}}}const Rt=[],X=[];function Xt(N){if(N.samples>0){if(ft(N)===!1){const A=N.textures,Q=N.width,ve=N.height;let _e=s.COLOR_BUFFER_BIT;const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=r.get(N),Pe=A.length>1;if(Pe)for(let Ie=0;Ie<A.length;Ie++)n.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ie=0;Ie<A.length;Ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[Ie]);const ot=r.get(A[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,Q,ve,0,0,Q,ve,_e,s.NEAREST),h===!0&&(Rt.length=0,X.length=0,Rt.push(s.COLOR_ATTACHMENT0+Ie),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Rt.push(me),X.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Rt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Ie=0;Ie<A.length;Ie++){n.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Be.__webglColorRenderbuffer[Ie]);const ot=r.get(A[Ie]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,ot,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function at(N){return Math.min(a.maxSamples,N.samples)}function ft(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(N){const A=u.render.frame;_.get(N)!==A&&(_.set(N,A),N.update())}function Tt(N,A){const Q=N.colorSpace,ve=N.format,_e=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==to&&Q!==Er&&(Et.getTransfer(Q)===Dt?(ve!==vi||_e!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function Xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=J,this.resetTextureUnits=ne,this.setTexture2D=fe,this.setTexture2DArray=oe,this.setTexture3D=ue,this.setTextureCube=V,this.rebindTextures=qe,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ft}function nE(s,e){function n(r,a=Er){let c;const u=Et.getTransfer(a);if(r===Ki)return s.UNSIGNED_BYTE;if(r===lf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===cf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===wg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Mg)return s.BYTE;if(r===Eg)return s.SHORT;if(r===qo)return s.UNSIGNED_SHORT;if(r===af)return s.INT;if(r===is)return s.UNSIGNED_INT;if(r===Xi)return s.FLOAT;if(r===$o)return s.HALF_FLOAT;if(r===Tg)return s.ALPHA;if(r===Ag)return s.RGB;if(r===vi)return s.RGBA;if(r===Cg)return s.LUMINANCE;if(r===Rg)return s.LUMINANCE_ALPHA;if(r===js)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===bg)return s.RED;if(r===uf)return s.RED_INTEGER;if(r===Pg)return s.RG;if(r===df)return s.RG_INTEGER;if(r===ff)return s.RGBA_INTEGER;if(r===Ul||r===Fl||r===Ol||r===kl)if(u===Dt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Ul)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ol)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Ul)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fl)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ol)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bd||r===Pd||r===Ld||r===Nd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===bd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ld)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dd||r===Id||r===Ud)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Dd||r===Id)return u===Dt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Ud)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fd||r===Od||r===kd||r===Bd||r===zd||r===Vd||r===Hd||r===Gd||r===Wd||r===jd||r===Xd||r===Yd||r===qd||r===$d)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Fd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Od)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Xd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qd)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$d)return u===Dt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bl||r===Kd||r===Zd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Bl)return u===Dt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Kd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lg||r===Jd||r===Qd||r===ef)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Bl)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Jd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Qd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ef)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class iE extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class In extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rE={type:"move"};class cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let a=null,c=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const M of e.hand.values()){const x=n.getJointPose(M,r),v=this._getHandJoint(m,M);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=_.position.distanceTo(g.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,r),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=n.getPose(e.targetRaySpace,r),a===null&&c!==null&&(a=c),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(rE)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=c!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new In;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const sE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oE=`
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

}`;class aE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const a=new kn,c=e.properties.get(a);c.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Rr({vertexShader:sE,fragmentShader:oE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new ql(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lE extends no{constructor(e,n){super();const r=this;let a=null,c=1,u=null,d="local-floor",h=1,m=null,_=null,g=null,y=null,S=null,E=null;const M=new aE,x=n.getContextAttributes();let v=null,L=null;const P=[],C=[],H=new _t;let F=null;const D=new Tn;D.viewport=new It;const k=new Tn;k.viewport=new It;const b=[D,k],T=new iE;let B=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=P[K];return he===void 0&&(he=new cd,P[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=P[K];return he===void 0&&(he=new cd,P[K]=he),he.getGripSpace()},this.getHand=function(K){let he=P[K];return he===void 0&&(he=new cd,P[K]=he),he.getHandSpace()};function J(K){const he=C.indexOf(K.inputSource);if(he===-1)return;const Se=P[he];Se!==void 0&&(Se.update(K.inputSource,K.frame,m||u),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function ce(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",ce),a.removeEventListener("inputsourceschange",fe);for(let K=0;K<P.length;K++){const he=C[K];he!==null&&(C[K]=null,P[K].disconnect(he))}B=null,ne=null,M.reset(),e.setRenderTarget(v),S=null,y=null,g=null,a=null,L=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(H.width,H.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",ce),a.addEventListener("inputsourceschange",fe),x.xrCompatible!==!0&&await n.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(H),a.renderState.layers===void 0){const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(a,n,he),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),L=new rs(S.framebufferWidth,S.framebufferHeight,{format:vi,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,Se=null,le=null;x.depth&&(le=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=x.stencil?Zs:js,Se=x.stencil?Ks:is);const Me={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:c};g=new XRWebGLBinding(a,n),y=g.createProjectionLayer(Me),a.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new rs(y.textureWidth,y.textureHeight,{format:vi,type:Ki,depthTexture:new Xg(y.textureWidth,y.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await a.requestReferenceSpace(d),Le.setContext(a),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function fe(K){for(let he=0;he<K.removed.length;he++){const Se=K.removed[he],le=C.indexOf(Se);le>=0&&(C[le]=null,P[le].disconnect(Se))}for(let he=0;he<K.added.length;he++){const Se=K.added[he];let le=C.indexOf(Se);if(le===-1){for(let Re=0;Re<P.length;Re++)if(Re>=C.length){C.push(Se),le=Re;break}else if(C[Re]===null){C[Re]=Se,le=Re;break}if(le===-1)break}const Me=P[le];Me&&Me.connect(Se)}}const oe=new j,ue=new j;function V(K,he,Se){oe.setFromMatrixPosition(he.matrixWorld),ue.setFromMatrixPosition(Se.matrixWorld);const le=oe.distanceTo(ue),Me=he.projectionMatrix.elements,Re=Se.projectionMatrix.elements,qe=Me[14]/(Me[10]-1),wt=Me[14]/(Me[10]+1),ct=(Me[9]+1)/Me[5],Rt=(Me[9]-1)/Me[5],X=(Me[8]-1)/Me[0],Xt=(Re[8]+1)/Re[0],at=qe*X,ft=qe*Xt,Ke=le/(-X+Xt),Tt=Ke*-X;if(he.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Tt),K.translateZ(Ke),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Xe=qe+Ke,N=wt+Ke,A=at-Tt,Q=ft+(le-Tt),ve=ct*wt/N*Xe,_e=Rt*wt/N*Xe;K.projectionMatrix.makePerspective(A,Q,ve,_e,Xe,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function de(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let he=K.near,Se=K.far;M.texture!==null&&(M.depthNear>0&&(he=M.depthNear),M.depthFar>0&&(Se=M.depthFar)),T.near=k.near=D.near=he,T.far=k.far=D.far=Se,(B!==T.near||ne!==T.far)&&(a.updateRenderState({depthNear:T.near,depthFar:T.far}),B=T.near,ne=T.far),D.layers.mask=K.layers.mask|2,k.layers.mask=K.layers.mask|4,T.layers.mask=D.layers.mask|k.layers.mask;const le=K.parent,Me=T.cameras;de(T,le);for(let Re=0;Re<Me.length;Re++)de(Me[Re],le);Me.length===2?V(T,D,k):T.projectionMatrix.copy(D.projectionMatrix),$(K,T,le)};function $(K,he,Se){Se===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=tf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(y===null&&S===null))return h},this.setFoveation=function(K){h=K,y!==null&&(y.fixedFoveation=K),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=K)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(T)};let O=null;function te(K,he){if(_=he.getViewerPose(m||u),E=he,_!==null){const Se=_.views;S!==null&&(e.setRenderTargetFramebuffer(L,S.framebuffer),e.setRenderTarget(L));let le=!1;Se.length!==T.cameras.length&&(T.cameras.length=0,le=!0);for(let Re=0;Re<Se.length;Re++){const qe=Se[Re];let wt=null;if(S!==null)wt=S.getViewport(qe);else{const Rt=g.getViewSubImage(y,qe);wt=Rt.viewport,Re===0&&(e.setRenderTargetTextures(L,Rt.colorTexture,y.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(L))}let ct=b[Re];ct===void 0&&(ct=new Tn,ct.layers.enable(Re),ct.viewport=new It,b[Re]=ct),ct.matrix.fromArray(qe.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(qe.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(wt.x,wt.y,wt.width,wt.height),Re===0&&(T.matrix.copy(ct.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),le===!0&&T.cameras.push(ct)}const Me=a.enabledFeatures;if(Me&&Me.includes("depth-sensing")){const Re=g.getDepthInformation(Se[0]);Re&&Re.isValid&&Re.texture&&M.init(e,Re,a.renderState)}}for(let Se=0;Se<P.length;Se++){const le=C[Se],Me=P[Se];le!==null&&Me!==void 0&&Me.update(le,he,m||u)}O&&O(K,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),E=null}const Le=new Wg;Le.setAnimationLoop(te),this.setAnimationLoop=function(K){O=K},this.dispose=function(){}}}const qr=new Ri,cE=new zt;function uE(s,e){function n(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function r(x,v){v.color.getRGB(x.fogColor.value,Vg(s)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function a(x,v,L,P,C){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(x,v):v.isMeshToonMaterial?(c(x,v),g(x,v)):v.isMeshPhongMaterial?(c(x,v),_(x,v)):v.isMeshStandardMaterial?(c(x,v),y(x,v),v.isMeshPhysicalMaterial&&S(x,v,C)):v.isMeshMatcapMaterial?(c(x,v),E(x,v)):v.isMeshDepthMaterial?c(x,v):v.isMeshDistanceMaterial?(c(x,v),M(x,v)):v.isMeshNormalMaterial?c(x,v):v.isLineBasicMaterial?(u(x,v),v.isLineDashedMaterial&&d(x,v)):v.isPointsMaterial?h(x,v,L,P):v.isSpriteMaterial?m(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,n(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,n(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,n(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===On&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,n(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===On&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,n(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,n(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,n(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const L=e.get(v),P=L.envMap,C=L.envMapRotation;P&&(x.envMap.value=P,qr.copy(C),qr.x*=-1,qr.y*=-1,qr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),x.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(qr)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,n(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,n(v.aoMap,x.aoMapTransform))}function u(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,n(v.map,x.mapTransform))}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function h(x,v,L,P){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*L,x.scale.value=P*.5,v.map&&(x.map.value=v.map,n(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,n(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,n(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,n(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function _(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function g(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function y(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,n(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,n(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function S(x,v,L){x.ior.value=v.ior,v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,n(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,n(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,n(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,n(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,n(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===On&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,n(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,n(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,n(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,n(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,n(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,n(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,n(v.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,v){v.matcap&&(x.matcap.value=v.matcap)}function M(x,v){const L=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function dE(s,e,n,r){let a={},c={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,P){const C=P.program;r.uniformBlockBinding(L,C)}function m(L,P){let C=a[L.id];C===void 0&&(E(L),C=_(L),a[L.id]=C,L.addEventListener("dispose",x));const H=P.program;r.updateUBOMapping(L,H);const F=e.render.frame;c[L.id]!==F&&(y(L),c[L.id]=F)}function _(L){const P=g();L.__bindingPointIndex=P;const C=s.createBuffer(),H=L.__size,F=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,H,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,C),C}function g(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const P=a[L.id],C=L.uniforms,H=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let F=0,D=C.length;F<D;F++){const k=Array.isArray(C[F])?C[F]:[C[F]];for(let b=0,T=k.length;b<T;b++){const B=k[b];if(S(B,F,b,H)===!0){const ne=B.__offset,J=Array.isArray(B.value)?B.value:[B.value];let ce=0;for(let fe=0;fe<J.length;fe++){const oe=J[fe],ue=M(oe);typeof oe=="number"||typeof oe=="boolean"?(B.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,ne+ce,B.__data)):oe.isMatrix3?(B.__data[0]=oe.elements[0],B.__data[1]=oe.elements[1],B.__data[2]=oe.elements[2],B.__data[3]=0,B.__data[4]=oe.elements[3],B.__data[5]=oe.elements[4],B.__data[6]=oe.elements[5],B.__data[7]=0,B.__data[8]=oe.elements[6],B.__data[9]=oe.elements[7],B.__data[10]=oe.elements[8],B.__data[11]=0):(oe.toArray(B.__data,ce),ce+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ne,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(L,P,C,H){const F=L.value,D=P+"_"+C;if(H[D]===void 0)return typeof F=="number"||typeof F=="boolean"?H[D]=F:H[D]=F.clone(),!0;{const k=H[D];if(typeof F=="number"||typeof F=="boolean"){if(k!==F)return H[D]=F,!0}else if(k.equals(F)===!1)return k.copy(F),!0}return!1}function E(L){const P=L.uniforms;let C=0;const H=16;for(let D=0,k=P.length;D<k;D++){const b=Array.isArray(P[D])?P[D]:[P[D]];for(let T=0,B=b.length;T<B;T++){const ne=b[T],J=Array.isArray(ne.value)?ne.value:[ne.value];for(let ce=0,fe=J.length;ce<fe;ce++){const oe=J[ce],ue=M(oe),V=C%H,de=V%ue.boundary,$=V+de;C+=de,$!==0&&H-$<ue.storage&&(C+=H-$),ne.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=C,C+=ue.storage}}}const F=C%H;return F>0&&(C+=H-F),L.__size=C,L.__cache={},this}function M(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function x(L){const P=L.target;P.removeEventListener("dispose",x);const C=u.indexOf(P.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(a[P.id]),delete a[P.id],delete c[P.id]}function v(){for(const L in a)s.deleteBuffer(a[L]);u=[],a={},c={}}return{bind:h,update:m,dispose:v}}class gf{constructor(e={}){const{canvas:n=ex(),context:r=null,depth:a=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const E=new Uint32Array(4),M=new Int32Array(4);let x=null,v=null;const L=[],P=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ii,this.toneMapping=Ar,this.toneMappingExposure=1;const C=this;let H=!1,F=0,D=0,k=null,b=-1,T=null;const B=new It,ne=new It;let J=null;const ce=new st(0);let fe=0,oe=n.width,ue=n.height,V=1,de=null,$=null;const O=new It(0,0,oe,ue),te=new It(0,0,oe,ue);let Le=!1;const K=new pf;let he=!1,Se=!1;const le=new zt,Me=new zt,Re=new j,qe=new It,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Rt(){return k===null?V:1}let X=r;function Xt(R,Y){return n.getContext(R,Y)}try{const R={alpha:!0,depth:a,stencil:c,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${of}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",Ne,!1),n.addEventListener("webglcontextcreationerror",pe,!1),X===null){const Y="webgl2";if(X=Xt(Y,R),X===null)throw Xt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,ft,Ke,Tt,Xe,N,A,Q,ve,_e,me,Be,Pe,Ie,ot,Ee,Fe,Ze,Je,Oe,ut,tt,St,W;function be(){at=new vM(X),at.init(),tt=new nE(X,at),ft=new dM(X,at,e,tt),Ke=new Q1(X,at),ft.reverseDepthBuffer&&y&&Ke.buffers.depth.setReversed(!0),Tt=new yM(X),Xe=new k1,N=new tE(X,at,Ke,Xe,ft,tt,Tt),A=new hM(C),Q=new gM(C),ve=new Cx(X),St=new cM(X,ve),_e=new _M(X,ve,Tt,St),me=new MM(X,_e,ve,Tt),Je=new SM(X,ft,N),Ee=new fM(Xe),Be=new O1(C,A,Q,at,ft,St,Ee),Pe=new uE(C,Xe),Ie=new z1,ot=new X1(at),Ze=new lM(C,A,Q,Ke,me,S,h),Fe=new Z1(C,me,ft),W=new dE(X,Tt,ft,Ke),Oe=new uM(X,at,Tt),ut=new xM(X,at,Tt),Tt.programs=Be.programs,C.capabilities=ft,C.extensions=at,C.properties=Xe,C.renderLists=Ie,C.shadowMap=Fe,C.state=Ke,C.info=Tt}be();const ae=new lE(C,X);this.xr=ae,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(oe,ue,!1))},this.getSize=function(R){return R.set(oe,ue)},this.setSize=function(R,Y,re=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=R,ue=Y,n.width=Math.floor(R*V),n.height=Math.floor(Y*V),re===!0&&(n.style.width=R+"px",n.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(oe*V,ue*V).floor()},this.setDrawingBufferSize=function(R,Y,re){oe=R,ue=Y,V=re,n.width=Math.floor(R*re),n.height=Math.floor(Y*re),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(O)},this.setViewport=function(R,Y,re,se){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,Y,re,se),Ke.viewport(B.copy(O).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(te)},this.setScissor=function(R,Y,re,se){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,Y,re,se),Ke.scissor(ne.copy(te).multiplyScalar(V).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(R){Ke.setScissorTest(Le=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(R=!0,Y=!0,re=!0){let se=0;if(R){let q=!1;if(k!==null){const Ce=k.texture.format;q=Ce===ff||Ce===df||Ce===uf}if(q){const Ce=k.texture.type,Te=Ce===Ki||Ce===is||Ce===qo||Ce===Ks||Ce===lf||Ce===cf,Ge=Ze.getClearColor(),Ve=Ze.getClearAlpha(),nt=Ge.r,rt=Ge.g,We=Ge.b;Te?(E[0]=nt,E[1]=rt,E[2]=We,E[3]=Ve,X.clearBufferuiv(X.COLOR,0,E)):(M[0]=nt,M[1]=rt,M[2]=We,M[3]=Ve,X.clearBufferiv(X.COLOR,0,M))}else se|=X.COLOR_BUFFER_BIT}Y&&(se|=X.DEPTH_BUFFER_BIT),re&&(se|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",pe,!1),Ie.dispose(),ot.dispose(),Xe.dispose(),A.dispose(),Q.dispose(),me.dispose(),St.dispose(),W.dispose(),Be.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",si),ae.removeEventListener("sessionend",Yn),bi.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const R=Tt.autoReset,Y=Fe.enabled,re=Fe.autoUpdate,se=Fe.needsUpdate,q=Fe.type;be(),Tt.autoReset=R,Fe.enabled=Y,Fe.autoUpdate=re,Fe.needsUpdate=se,Fe.type=q}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){const Y=R.target;Y.removeEventListener("dispose",$e),yt(Y)}function yt(R){Ft(R),Xe.remove(R)}function Ft(R){const Y=Xe.get(R).programs;Y!==void 0&&(Y.forEach(function(re){Be.releaseProgram(re)}),R.isShaderMaterial&&Be.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,re,se,q,Ce){Y===null&&(Y=wt);const Te=q.isMesh&&q.matrixWorld.determinant()<0,Ge=na(R,Y,re,se,q);Ke.setMaterial(se,Te);let Ve=re.index,nt=1;if(se.wireframe===!0){if(Ve=_e.getWireframeAttribute(re),Ve===void 0)return;nt=2}const rt=re.drawRange,We=re.attributes.position;let xt=rt.start*nt,bt=(rt.start+rt.count)*nt;Ce!==null&&(xt=Math.max(xt,Ce.start*nt),bt=Math.min(bt,(Ce.start+Ce.count)*nt)),Ve!==null?(xt=Math.max(xt,0),bt=Math.min(bt,Ve.count)):We!=null&&(xt=Math.max(xt,0),bt=Math.min(bt,We.count));const vt=bt-xt;if(vt<0||vt===1/0)return;St.setup(q,se,Ge,re,Ve);let fn,lt=Oe;if(Ve!==null&&(fn=ve.get(Ve),lt=ut,lt.setIndex(fn)),q.isMesh)se.wireframe===!0?(Ke.setLineWidth(se.wireframeLinewidth*Rt()),lt.setMode(X.LINES)):lt.setMode(X.TRIANGLES);else if(q.isLine){let Ye=se.linewidth;Ye===void 0&&(Ye=1),Ke.setLineWidth(Ye*Rt()),q.isLineSegments?lt.setMode(X.LINES):q.isLineLoop?lt.setMode(X.LINE_LOOP):lt.setMode(X.LINE_STRIP)}else q.isPoints?lt.setMode(X.POINTS):q.isSprite&&lt.setMode(X.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ye=q._multiDrawStarts,oi=q._multiDrawCounts,At=q._multiDrawCount,hn=Ve?ve.get(Ve).bytesPerElement:1,ai=Xe.get(se).currentProgram.getUniforms();for(let Zt=0;Zt<At;Zt++)ai.setValue(X,"_gl_DrawID",Zt),lt.render(Ye[Zt]/hn,oi[Zt])}else if(q.isInstancedMesh)lt.renderInstances(xt,vt,q.count);else if(re.isInstancedBufferGeometry){const Ye=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,oi=Math.min(re.instanceCount,Ye);lt.renderInstances(xt,vt,oi)}else lt.render(xt,vt)};function mt(R,Y,re){R.transparent===!0&&R.side===Ai&&R.forceSinglePass===!1?(R.side=On,R.needsUpdate=!0,os(R,Y,re),R.side=Cr,R.needsUpdate=!0,os(R,Y,re),R.side=Ai):os(R,Y,re)}this.compile=function(R,Y,re=null){re===null&&(re=R),v=ot.get(re),v.init(Y),P.push(v),re.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),R!==re&&R.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const se=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ce=q.material;if(Ce)if(Array.isArray(Ce))for(let Te=0;Te<Ce.length;Te++){const Ge=Ce[Te];mt(Ge,re,q),se.add(Ge)}else mt(Ce,re,q),se.add(Ce)}),P.pop(),v=null,se},this.compileAsync=function(R,Y,re=null){const se=this.compile(R,Y,re);return new Promise(q=>{function Ce(){if(se.forEach(function(Te){Xe.get(Te).currentProgram.isReady()&&se.delete(Te)}),se.size===0){q(R);return}setTimeout(Ce,10)}at.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let cn=null;function Kt(R){cn&&cn(R)}function si(){bi.stop()}function Yn(){bi.start()}const bi=new Wg;bi.setAnimationLoop(Kt),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(R){cn=R,ae.setAnimationLoop(R),R===null?bi.stop():bi.start()},ae.addEventListener("sessionstart",si),ae.addEventListener("sessionend",Yn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(Y),Y=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Y,k),v=ot.get(R,P.length),v.init(Y),P.push(v),Me.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),K.setFromProjectionMatrix(Me),Se=this.localClippingEnabled,he=Ee.init(this.clippingPlanes,Se),x=Ie.get(R,L.length),x.init(),L.push(x),ae.enabled===!0&&ae.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&Pi(Ce,Y,-1/0,C.sortObjects)}Pi(R,Y,0,C.sortObjects),x.finish(),C.sortObjects===!0&&x.sort(de,$),ct=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ct&&Ze.addToRenderList(x,R),this.info.render.frame++,he===!0&&Ee.beginShadows();const re=v.state.shadowsArray;Fe.render(re,R,Y),he===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=x.opaque,q=x.transmissive;if(v.setupLights(),Y.isArrayCamera){const Ce=Y.cameras;if(q.length>0)for(let Te=0,Ge=Ce.length;Te<Ge;Te++){const Ve=Ce[Te];Pr(se,q,R,Ve)}ct&&Ze.render(R);for(let Te=0,Ge=Ce.length;Te<Ge;Te++){const Ve=Ce[Te];br(x,R,Ve,Ve.viewport)}}else q.length>0&&Pr(se,q,R,Y),ct&&Ze.render(R),br(x,R,Y);k!==null&&(N.updateMultisampleRenderTarget(k),N.updateRenderTargetMipmap(k)),R.isScene===!0&&R.onAfterRender(C,R,Y),St.resetDefaultState(),b=-1,T=null,P.pop(),P.length>0?(v=P[P.length-1],he===!0&&Ee.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Pi(R,Y,re,se){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){se&&qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);const Te=me.update(R),Ge=R.material;Ge.visible&&x.push(R,Te,Ge,re,qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){const Te=me.update(R),Ge=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qe.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),qe.copy(Te.boundingSphere.center)),qe.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(Ge)){const Ve=Te.groups;for(let nt=0,rt=Ve.length;nt<rt;nt++){const We=Ve[nt],xt=Ge[We.materialIndex];xt&&xt.visible&&x.push(R,Te,xt,re,qe.z,We)}}else Ge.visible&&x.push(R,Te,Ge,re,qe.z,null)}}const Ce=R.children;for(let Te=0,Ge=Ce.length;Te<Ge;Te++)Pi(Ce[Te],Y,re,se)}function br(R,Y,re,se){const q=R.opaque,Ce=R.transmissive,Te=R.transparent;v.setupLightsView(re),he===!0&&Ee.setGlobalState(C.clippingPlanes,re),se&&Ke.viewport(B.copy(se)),q.length>0&&Zi(q,Y,re),Ce.length>0&&Zi(Ce,Y,re),Te.length>0&&Zi(Te,Y,re),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Pr(R,Y,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[se.id]===void 0&&(v.state.transmissionRenderTarget[se.id]=new rs(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?$o:Ki,minFilter:es,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Ce=v.state.transmissionRenderTarget[se.id],Te=se.viewport||B;Ce.setSize(Te.z,Te.w);const Ge=C.getRenderTarget();C.setRenderTarget(Ce),C.getClearColor(ce),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),ct&&Ze.render(re);const Ve=C.toneMapping;C.toneMapping=Ar;const nt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),v.setupLightsView(se),he===!0&&Ee.setGlobalState(C.clippingPlanes,se),Zi(R,re,se),N.updateMultisampleRenderTarget(Ce),N.updateRenderTargetMipmap(Ce),at.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let We=0,xt=Y.length;We<xt;We++){const bt=Y[We],vt=bt.object,fn=bt.geometry,lt=bt.material,Ye=bt.group;if(lt.side===Ai&&vt.layers.test(se.layers)){const oi=lt.side;lt.side=On,lt.needsUpdate=!0,ea(vt,re,se,fn,lt,Ye),lt.side=oi,lt.needsUpdate=!0,rt=!0}}rt===!0&&(N.updateMultisampleRenderTarget(Ce),N.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Ge),C.setClearColor(ce,fe),nt!==void 0&&(se.viewport=nt),C.toneMapping=Ve}function Zi(R,Y,re){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Ce=R.length;q<Ce;q++){const Te=R[q],Ge=Te.object,Ve=Te.geometry,nt=se===null?Te.material:se,rt=Te.group;Ge.layers.test(re.layers)&&ea(Ge,Y,re,Ve,nt,rt)}}function ea(R,Y,re,se,q,Ce){R.onBeforeRender(C,Y,re,se,q,Ce),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(C,Y,re,se,R,Ce),q.transparent===!0&&q.side===Ai&&q.forceSinglePass===!1?(q.side=On,q.needsUpdate=!0,C.renderBufferDirect(re,Y,se,q,R,Ce),q.side=Cr,q.needsUpdate=!0,C.renderBufferDirect(re,Y,se,q,R,Ce),q.side=Ai):C.renderBufferDirect(re,Y,se,q,R,Ce),R.onAfterRender(C,Y,re,se,q,Ce)}function os(R,Y,re){Y.isScene!==!0&&(Y=wt);const se=Xe.get(R),q=v.state.lights,Ce=v.state.shadowsArray,Te=q.state.version,Ge=Be.getParameters(R,q.state,Ce,Y,re),Ve=Be.getProgramCacheKey(Ge);let nt=se.programs;se.environment=R.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(R.isMeshStandardMaterial?Q:A).get(R.envMap||se.environment),se.envMapRotation=se.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",$e),nt=new Map,se.programs=nt);let rt=nt.get(Ve);if(rt!==void 0){if(se.currentProgram===rt&&se.lightsStateVersion===Te)return xi(R,Ge),rt}else Ge.uniforms=Be.getUniforms(R),R.onBeforeCompile(Ge,C),rt=Be.acquireProgram(Ge,Ve),nt.set(Ve,rt),se.uniforms=Ge.uniforms;const We=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Ee.uniform),xi(R,Ge),se.needsLights=Jl(R),se.lightsStateVersion=Te,se.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.lightProbe.value=q.state.probe,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.directionalShadowMap.value=q.state.directionalShadowMap,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotShadowMap.value=q.state.spotShadowMap,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMap.value=q.state.pointShadowMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),se.currentProgram=rt,se.uniformsList=null,rt}function ta(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=Vl.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function xi(R,Y){const re=Xe.get(R);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function na(R,Y,re,se,q){Y.isScene!==!0&&(Y=wt),N.resetTextureUnits();const Ce=Y.fog,Te=se.isMeshStandardMaterial?Y.environment:null,Ge=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:to,Ve=(se.isMeshStandardMaterial?Q:A).get(se.envMap||Te),nt=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,rt=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),We=!!re.morphAttributes.position,xt=!!re.morphAttributes.normal,bt=!!re.morphAttributes.color;let vt=Ar;se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=C.toneMapping);const fn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,lt=fn!==void 0?fn.length:0,Ye=Xe.get(se),oi=v.state.lights;if(he===!0&&(Se===!0||R!==T)){const yn=R===T&&se.id===b;Ee.setState(se,R,yn)}let At=!1;se.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==oi.state.version||Ye.outputColorSpace!==Ge||q.isBatchedMesh&&Ye.batching===!1||!q.isBatchedMesh&&Ye.batching===!0||q.isBatchedMesh&&Ye.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ye.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ye.instancing===!1||!q.isInstancedMesh&&Ye.instancing===!0||q.isSkinnedMesh&&Ye.skinning===!1||!q.isSkinnedMesh&&Ye.skinning===!0||q.isInstancedMesh&&Ye.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ye.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ye.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ye.instancingMorph===!1&&q.morphTexture!==null||Ye.envMap!==Ve||se.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ee.numPlanes||Ye.numIntersection!==Ee.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==rt||Ye.morphTargets!==We||Ye.morphNormals!==xt||Ye.morphColors!==bt||Ye.toneMapping!==vt||Ye.morphTargetsCount!==lt)&&(At=!0):(At=!0,Ye.__version=se.version);let hn=Ye.currentProgram;At===!0&&(hn=os(se,Y,q));let ai=!1,Zt=!1,yi=!1;const Ut=hn.getUniforms(),qn=Ye.uniforms;if(Ke.useProgram(hn.program)&&(ai=!0,Zt=!0,yi=!0),se.id!==b&&(b=se.id,Zt=!0),ai||T!==R){Ke.buffers.depth.getReversed()?(le.copy(R.projectionMatrix),nx(le),ix(le),Ut.setValue(X,"projectionMatrix",le)):Ut.setValue(X,"projectionMatrix",R.projectionMatrix),Ut.setValue(X,"viewMatrix",R.matrixWorldInverse);const $n=Ut.map.cameraPosition;$n!==void 0&&$n.setValue(X,Re.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&Ut.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ut.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,Zt=!0,yi=!0)}if(q.isSkinnedMesh){Ut.setOptional(X,q,"bindMatrix"),Ut.setOptional(X,q,"bindMatrixInverse");const yn=q.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ut.setValue(X,"boneTexture",yn.boneTexture,N))}q.isBatchedMesh&&(Ut.setOptional(X,q,"batchingTexture"),Ut.setValue(X,"batchingTexture",q._matricesTexture,N),Ut.setOptional(X,q,"batchingIdTexture"),Ut.setValue(X,"batchingIdTexture",q._indirectTexture,N),Ut.setOptional(X,q,"batchingColorTexture"),q._colorsTexture!==null&&Ut.setValue(X,"batchingColorTexture",q._colorsTexture,N));const Li=re.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&Je.update(q,re,hn),(Zt||Ye.receiveShadow!==q.receiveShadow)&&(Ye.receiveShadow=q.receiveShadow,Ut.setValue(X,"receiveShadow",q.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(qn.envMap.value=Ve,qn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(qn.envMapIntensity.value=Y.environmentIntensity),Zt&&(Ut.setValue(X,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&ia(qn,yi),Ce&&se.fog===!0&&Pe.refreshFogUniforms(qn,Ce),Pe.refreshMaterialUniforms(qn,se,V,ue,v.state.transmissionRenderTarget[R.id]),Vl.upload(X,ta(Ye),qn,N)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Vl.upload(X,ta(Ye),qn,N),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ut.setValue(X,"center",q.center),Ut.setValue(X,"modelViewMatrix",q.modelViewMatrix),Ut.setValue(X,"normalMatrix",q.normalMatrix),Ut.setValue(X,"modelMatrix",q.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const yn=se.uniformsGroups;for(let $n=0,An=yn.length;$n<An;$n++){const ra=yn[$n];W.update(ra,hn),W.bind(ra,hn)}}return hn}function ia(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Jl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,Y,re){Xe.get(R.texture).__webglTexture=Y,Xe.get(R.depthTexture).__webglTexture=re;const se=Xe.get(R);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){const re=Xe.get(R);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,re=0){k=R,F=Y,D=re;let se=!0,q=null,Ce=!1,Te=!1;if(R){const Ve=Xe.get(R);if(Ve.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(X.FRAMEBUFFER,null),se=!1;else if(Ve.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Ve.__hasExternalTextures)N.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(Ve.__boundDepthTexture!==We){if(We!==null&&Xe.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Te=!0);const rt=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[Y])?q=rt[Y][re]:q=rt[Y],Ce=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?q=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?q=rt[re]:q=rt,B.copy(R.viewport),ne.copy(R.scissor),J=R.scissorTest}else B.copy(O).multiplyScalar(V).floor(),ne.copy(te).multiplyScalar(V).floor(),J=Le;if(Ke.bindFramebuffer(X.FRAMEBUFFER,q)&&se&&Ke.drawBuffers(R,q),Ke.viewport(B),Ke.scissor(ne),Ke.setScissorTest(J),Ce){const Ve=Xe.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ve.__webglTexture,re)}else if(Te){const Ve=Xe.get(R.texture),nt=Y||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ve.__webglTexture,re||0,nt)}b=-1},this.readRenderTargetPixels=function(R,Y,re,se,q,Ce,Te){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Ge=Ge[Te]),Ge){Ke.bindFramebuffer(X.FRAMEBUFFER,Ge);try{const Ve=R.texture,nt=Ve.format,rt=Ve.type;if(!ft.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-se&&re>=0&&re<=R.height-q&&X.readPixels(Y,re,se,q,tt.convert(nt),tt.convert(rt),Ce)}finally{const Ve=k!==null?Xe.get(k).__webglFramebuffer:null;Ke.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,Y,re,se,q,Ce,Te){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Ge=Ge[Te]),Ge){const Ve=R.texture,nt=Ve.format,rt=Ve.type;if(!ft.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-se&&re>=0&&re<=R.height-q){Ke.bindFramebuffer(X.FRAMEBUFFER,Ge);const We=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(Y,re,se,q,tt.convert(nt),tt.convert(rt),0);const xt=k!==null?Xe.get(k).__webglFramebuffer:null;Ke.bindFramebuffer(X.FRAMEBUFFER,xt);const bt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await tx(X,bt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.deleteBuffer(We),X.deleteSync(bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,re=0){R.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);const se=Math.pow(2,-re),q=Math.floor(R.image.width*se),Ce=Math.floor(R.image.height*se),Te=Y!==null?Y.x:0,Ge=Y!==null?Y.y:0;N.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,Te,Ge,q,Ce),Ke.unbindTexture()},this.copyTextureToTexture=function(R,Y,re=null,se=null,q=0){R.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,R=arguments[1],Y=arguments[2],q=arguments[3]||0,re=null);let Ce,Te,Ge,Ve,nt,rt,We,xt,bt;const vt=R.isCompressedTexture?R.mipmaps[q]:R.image;re!==null?(Ce=re.max.x-re.min.x,Te=re.max.y-re.min.y,Ge=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,nt=re.min.y,rt=re.isBox3?re.min.z:0):(Ce=vt.width,Te=vt.height,Ge=vt.depth||1,Ve=0,nt=0,rt=0),se!==null?(We=se.x,xt=se.y,bt=se.z):(We=0,xt=0,bt=0);const fn=tt.convert(Y.format),lt=tt.convert(Y.type);let Ye;Y.isData3DTexture?(N.setTexture3D(Y,0),Ye=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),Ye=X.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),Ye=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);const oi=X.getParameter(X.UNPACK_ROW_LENGTH),At=X.getParameter(X.UNPACK_IMAGE_HEIGHT),hn=X.getParameter(X.UNPACK_SKIP_PIXELS),ai=X.getParameter(X.UNPACK_SKIP_ROWS),Zt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,vt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,vt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,nt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,rt);const yi=R.isDataArrayTexture||R.isData3DTexture,Ut=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const qn=Xe.get(R),Li=Xe.get(Y),yn=Xe.get(qn.__renderTarget),$n=Xe.get(Li.__renderTarget);Ke.bindFramebuffer(X.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ke.bindFramebuffer(X.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let An=0;An<Ge;An++)yi&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,q,rt+An),R.isDepthTexture?(Ut&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get(Y).__webglTexture,q,bt+An),X.blitFramebuffer(Ve,nt,Ce,Te,We,xt,Ce,Te,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ut?X.copyTexSubImage3D(Ye,q,We,xt,bt+An,Ve,nt,Ce,Te):X.copyTexSubImage2D(Ye,q,We,xt,bt+An,Ve,nt,Ce,Te);Ke.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ut?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ye,q,We,xt,bt,Ce,Te,Ge,fn,lt,vt.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,q,We,xt,bt,Ce,Te,Ge,fn,vt.data):X.texSubImage3D(Ye,q,We,xt,bt,Ce,Te,Ge,fn,lt,vt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,q,We,xt,Ce,Te,fn,lt,vt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,q,We,xt,vt.width,vt.height,fn,vt.data):X.texSubImage2D(X.TEXTURE_2D,q,We,xt,Ce,Te,fn,lt,vt);X.pixelStorei(X.UNPACK_ROW_LENGTH,oi),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,At),X.pixelStorei(X.UNPACK_SKIP_PIXELS,hn),X.pixelStorei(X.UNPACK_SKIP_ROWS,ai),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Zt),q===0&&Y.generateMipmaps&&X.generateMipmap(Ye),Ke.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,re=null,se=null,q=0){return R.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,R=arguments[2],Y=arguments[3],q=arguments[4]||0),jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,re,se,q)},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Ke.unbindTexture()},this.resetState=function(){F=0,D=0,k=null,Ke.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),n.unpackColorSpace=Et._getUnpackColorSpace()}}class vf{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=n}clone(){return new vf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _f extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class qi extends ss{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wl=new j,jl=new j,ig=new zt,Go=new hf,Cl=new Qo,ud=new j,rg=new j;class fE extends ln{constructor(e=new nn,n=new qi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let a=1,c=n.count;a<c;a++)Wl.fromBufferAttribute(n,a-1),jl.fromBufferAttribute(n,a),r[a]=r[a-1],r[a]+=Wl.distanceTo(jl);e.setAttribute("lineDistance",new Lt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,a=this.matrixWorld,c=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Cl.copy(r.boundingSphere),Cl.applyMatrix4(a),Cl.radius+=c,e.ray.intersectsSphere(Cl)===!1)return;ig.copy(a).invert(),Go.copy(e.ray).applyMatrix4(ig);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=this.isLineSegments?2:1,_=r.index,y=r.attributes.position;if(_!==null){const S=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let M=S,x=E-1;M<x;M+=m){const v=_.getX(M),L=_.getX(M+1),P=Rl(this,e,Go,h,v,L);P&&n.push(P)}if(this.isLineLoop){const M=_.getX(E-1),x=_.getX(S),v=Rl(this,e,Go,h,M,x);v&&n.push(v)}}else{const S=Math.max(0,u.start),E=Math.min(y.count,u.start+u.count);for(let M=S,x=E-1;M<x;M+=m){const v=Rl(this,e,Go,h,M,M+1);v&&n.push(v)}if(this.isLineLoop){const M=Rl(this,e,Go,h,E-1,S);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=a.length;c<u;c++){const d=a[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Rl(s,e,n,r,a,c){const u=s.geometry.attributes.position;if(Wl.fromBufferAttribute(u,a),jl.fromBufferAttribute(u,c),n.distanceSqToSegment(Wl,jl,ud,rg)>r)return;ud.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ud);if(!(h<e.near||h>e.far))return{distance:h,point:rg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const sg=new j,og=new j;class wr extends fE{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let a=0,c=n.count;a<c;a+=2)sg.fromBufferAttribute(n,a),og.fromBufferAttribute(n,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+sg.distanceTo(og);e.setAttribute("lineDistance",new Lt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xf extends ss{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ag=new zt,rf=new hf,bl=new Qo,Pl=new j;class Zg extends ln{constructor(e=new nn,n=new xf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const r=this.geometry,a=this.matrixWorld,c=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bl.copy(r.boundingSphere),bl.applyMatrix4(a),bl.radius+=c,e.ray.intersectsSphere(bl)===!1)return;ag.copy(a).invert(),rf.copy(e.ray).applyMatrix4(ag);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=r.index,g=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),S=Math.min(m.count,u.start+u.count);for(let E=y,M=S;E<M;E++){const x=m.getX(E);Pl.fromBufferAttribute(g,x),lg(Pl,x,h,a,e,n,this)}}else{const y=Math.max(0,u.start),S=Math.min(g.count,u.start+u.count);for(let E=y,M=S;E<M;E++)Pl.fromBufferAttribute(g,E),lg(Pl,E,h,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=a.length;c<u;c++){const d=a[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function lg(s,e,n,r,a,c,u){const d=rf.distanceSqToPoint(s);if(d<n){const h=new j;rf.closestPointToPoint(s,h),h.applyMatrix4(r);const m=a.ray.origin.distanceTo(h);if(m<a.near||m>a.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Kl extends nn{constructor(e=1,n=1,r=1,a=32,c=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:c,openEnded:u,thetaStart:d,thetaLength:h};const m=this;a=Math.floor(a),c=Math.floor(c);const _=[],g=[],y=[],S=[];let E=0;const M=[],x=r/2;let v=0;L(),u===!1&&(e>0&&P(!0),n>0&&P(!1)),this.setIndex(_),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(S,2));function L(){const C=new j,H=new j;let F=0;const D=(n-e)/r;for(let k=0;k<=c;k++){const b=[],T=k/c,B=T*(n-e)+e;for(let ne=0;ne<=a;ne++){const J=ne/a,ce=J*h+d,fe=Math.sin(ce),oe=Math.cos(ce);H.x=B*fe,H.y=-T*r+x,H.z=B*oe,g.push(H.x,H.y,H.z),C.set(fe,D,oe).normalize(),y.push(C.x,C.y,C.z),S.push(J,1-T),b.push(E++)}M.push(b)}for(let k=0;k<a;k++)for(let b=0;b<c;b++){const T=M[b][k],B=M[b+1][k],ne=M[b+1][k+1],J=M[b][k+1];(e>0||b!==0)&&(_.push(T,B,J),F+=3),(n>0||b!==c-1)&&(_.push(B,ne,J),F+=3)}m.addGroup(v,F,0),v+=F}function P(C){const H=E,F=new _t,D=new j;let k=0;const b=C===!0?e:n,T=C===!0?1:-1;for(let ne=1;ne<=a;ne++)g.push(0,x*T,0),y.push(0,T,0),S.push(.5,.5),E++;const B=E;for(let ne=0;ne<=a;ne++){const ce=ne/a*h+d,fe=Math.cos(ce),oe=Math.sin(ce);D.x=b*oe,D.y=x*T,D.z=b*fe,g.push(D.x,D.y,D.z),y.push(0,T,0),F.x=fe*.5+.5,F.y=oe*.5*T+.5,S.push(F.x,F.y),E++}for(let ne=0;ne<a;ne++){const J=H+ne,ce=B+ne;C===!0?_.push(ce,ce+1,J):_.push(ce+1,ce,J),k+=3}m.addGroup(v,k,C===!0?1:2),v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends Kl{constructor(e=1,n=1,r=32,a=1,c=!1,u=0,d=Math.PI*2){super(0,e,n,r,a,c,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:r,heightSegments:a,openEnded:c,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ro extends nn{constructor(e=[],n=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:r,detail:a};const c=[],u=[];d(a),m(r),_(),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(c.slice(),3)),this.setAttribute("uv",new Lt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const P=new j,C=new j,H=new j;for(let F=0;F<n.length;F+=3)S(n[F+0],P),S(n[F+1],C),S(n[F+2],H),h(P,C,H,L)}function h(L,P,C,H){const F=H+1,D=[];for(let k=0;k<=F;k++){D[k]=[];const b=L.clone().lerp(C,k/F),T=P.clone().lerp(C,k/F),B=F-k;for(let ne=0;ne<=B;ne++)ne===0&&k===F?D[k][ne]=b:D[k][ne]=b.clone().lerp(T,ne/B)}for(let k=0;k<F;k++)for(let b=0;b<2*(F-k)-1;b++){const T=Math.floor(b/2);b%2===0?(y(D[k][T+1]),y(D[k+1][T]),y(D[k][T])):(y(D[k][T+1]),y(D[k+1][T+1]),y(D[k+1][T]))}}function m(L){const P=new j;for(let C=0;C<c.length;C+=3)P.x=c[C+0],P.y=c[C+1],P.z=c[C+2],P.normalize().multiplyScalar(L),c[C+0]=P.x,c[C+1]=P.y,c[C+2]=P.z}function _(){const L=new j;for(let P=0;P<c.length;P+=3){L.x=c[P+0],L.y=c[P+1],L.z=c[P+2];const C=x(L)/2/Math.PI+.5,H=v(L)/Math.PI+.5;u.push(C,1-H)}E(),g()}function g(){for(let L=0;L<u.length;L+=6){const P=u[L+0],C=u[L+2],H=u[L+4],F=Math.max(P,C,H),D=Math.min(P,C,H);F>.9&&D<.1&&(P<.2&&(u[L+0]+=1),C<.2&&(u[L+2]+=1),H<.2&&(u[L+4]+=1))}}function y(L){c.push(L.x,L.y,L.z)}function S(L,P){const C=L*3;P.x=e[C+0],P.y=e[C+1],P.z=e[C+2]}function E(){const L=new j,P=new j,C=new j,H=new j,F=new _t,D=new _t,k=new _t;for(let b=0,T=0;b<c.length;b+=9,T+=6){L.set(c[b+0],c[b+1],c[b+2]),P.set(c[b+3],c[b+4],c[b+5]),C.set(c[b+6],c[b+7],c[b+8]),F.set(u[T+0],u[T+1]),D.set(u[T+2],u[T+3]),k.set(u[T+4],u[T+5]),H.copy(L).add(P).add(C).divideScalar(3);const B=x(H);M(F,T+0,L,B),M(D,T+2,P,B),M(k,T+4,C,B)}}function M(L,P,C,H){H<0&&L.x===1&&(u[P]=L.x-1),C.x===0&&C.z===0&&(u[P]=H/2/Math.PI+.5)}function x(L){return Math.atan2(L.z,-L.x)}function v(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.vertices,e.indices,e.radius,e.details)}}class Zl extends ro{constructor(e=1,n=0){const r=(1+Math.sqrt(5))/2,a=1/r,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,u,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Zl(e.radius,e.detail)}}const Ll=new j,Nl=new j,dd=new j,Dl=new ri;class ts extends nn{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const a=Math.pow(10,4),c=Math.cos(zl*n),u=e.getIndex(),d=e.getAttribute("position"),h=u?u.count:d.count,m=[0,0,0],_=["a","b","c"],g=new Array(3),y={},S=[];for(let E=0;E<h;E+=3){u?(m[0]=u.getX(E),m[1]=u.getX(E+1),m[2]=u.getX(E+2)):(m[0]=E,m[1]=E+1,m[2]=E+2);const{a:M,b:x,c:v}=Dl;if(M.fromBufferAttribute(d,m[0]),x.fromBufferAttribute(d,m[1]),v.fromBufferAttribute(d,m[2]),Dl.getNormal(dd),g[0]=`${Math.round(M.x*a)},${Math.round(M.y*a)},${Math.round(M.z*a)}`,g[1]=`${Math.round(x.x*a)},${Math.round(x.y*a)},${Math.round(x.z*a)}`,g[2]=`${Math.round(v.x*a)},${Math.round(v.y*a)},${Math.round(v.z*a)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let L=0;L<3;L++){const P=(L+1)%3,C=g[L],H=g[P],F=Dl[_[L]],D=Dl[_[P]],k=`${C}_${H}`,b=`${H}_${C}`;b in y&&y[b]?(dd.dot(y[b].normal)<=c&&(S.push(F.x,F.y,F.z),S.push(D.x,D.y,D.z)),y[b]=null):k in y||(y[k]={index0:m[L],index1:m[P],normal:dd.clone()})}}for(const E in y)if(y[E]){const{index0:M,index1:x}=y[E];Ll.fromBufferAttribute(d,M),Nl.fromBufferAttribute(d,x),S.push(Ll.x,Ll.y,Ll.z),S.push(Nl.x,Nl.y,Nl.z)}this.setAttribute("position",new Lt(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class yf extends ro{constructor(e=1,n=0){const r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,c,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new yf(e.radius,e.detail)}}class ns extends ro{constructor(e=1,n=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new ns(e.radius,e.detail)}}class Sf extends nn{constructor(e=.5,n=1,r=32,a=1,c=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:a,thetaStart:c,thetaLength:u},r=Math.max(3,r),a=Math.max(1,a);const d=[],h=[],m=[],_=[];let g=e;const y=(n-e)/a,S=new j,E=new _t;for(let M=0;M<=a;M++){for(let x=0;x<=r;x++){const v=c+x/r*u;S.x=g*Math.cos(v),S.y=g*Math.sin(v),h.push(S.x,S.y,S.z),m.push(0,0,1),E.x=(S.x/n+1)/2,E.y=(S.y/n+1)/2,_.push(E.x,E.y)}g+=y}for(let M=0;M<a;M++){const x=M*(r+1);for(let v=0;v<r;v++){const L=v+x,P=L,C=L+r+1,H=L+r+2,F=L+1;d.push(P,C,F),d.push(C,H,F)}}this.setIndex(d),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(m,3)),this.setAttribute("uv",new Lt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mf extends nn{constructor(e=1,n=32,r=16,a=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:a,phiLength:c,thetaStart:u,thetaLength:d},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let m=0;const _=[],g=new j,y=new j,S=[],E=[],M=[],x=[];for(let v=0;v<=r;v++){const L=[],P=v/r;let C=0;v===0&&u===0?C=.5/n:v===r&&h===Math.PI&&(C=-.5/n);for(let H=0;H<=n;H++){const F=H/n;g.x=-e*Math.cos(a+F*c)*Math.sin(u+P*d),g.y=e*Math.cos(u+P*d),g.z=e*Math.sin(a+F*c)*Math.sin(u+P*d),E.push(g.x,g.y,g.z),y.copy(g).normalize(),M.push(y.x,y.y,y.z),x.push(F+C,1-P),L.push(m++)}_.push(L)}for(let v=0;v<r;v++)for(let L=0;L<n;L++){const P=_[v][L+1],C=_[v][L],H=_[v+1][L],F=_[v+1][L+1];(v!==0||u>0)&&S.push(P,C,F),(v!==r-1||h<Math.PI)&&S.push(C,H,F)}this.setIndex(S),this.setAttribute("position",new Lt(E,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ef extends ro{constructor(e=1,n=0){const r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Ef(e.radius,e.detail)}}class Yo extends nn{constructor(e=1,n=.4,r=12,a=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:a,arc:c},r=Math.floor(r),a=Math.floor(a);const u=[],d=[],h=[],m=[],_=new j,g=new j,y=new j;for(let S=0;S<=r;S++)for(let E=0;E<=a;E++){const M=E/a*c,x=S/r*Math.PI*2;g.x=(e+n*Math.cos(x))*Math.cos(M),g.y=(e+n*Math.cos(x))*Math.sin(M),g.z=n*Math.sin(x),d.push(g.x,g.y,g.z),_.x=e*Math.cos(M),_.y=e*Math.sin(M),y.subVectors(g,_).normalize(),h.push(y.x,y.y,y.z),m.push(E/a),m.push(S/r)}for(let S=1;S<=r;S++)for(let E=1;E<=a;E++){const M=(a+1)*S+E-1,x=(a+1)*(S-1)+E-1,v=(a+1)*(S-1)+E,L=(a+1)*S+E;u.push(M,x,L),u.push(x,v,L)}this.setIndex(u),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wf extends nn{constructor(e=1,n=.4,r=64,a=8,c=2,u=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:r,radialSegments:a,p:c,q:u},r=Math.floor(r),a=Math.floor(a);const d=[],h=[],m=[],_=[],g=new j,y=new j,S=new j,E=new j,M=new j,x=new j,v=new j;for(let P=0;P<=r;++P){const C=P/r*c*Math.PI*2;L(C,c,u,e,S),L(C+.01,c,u,e,E),x.subVectors(E,S),v.addVectors(E,S),M.crossVectors(x,v),v.crossVectors(M,x),M.normalize(),v.normalize();for(let H=0;H<=a;++H){const F=H/a*Math.PI*2,D=-n*Math.cos(F),k=n*Math.sin(F);g.x=S.x+(D*v.x+k*M.x),g.y=S.y+(D*v.y+k*M.y),g.z=S.z+(D*v.z+k*M.z),h.push(g.x,g.y,g.z),y.subVectors(g,S).normalize(),m.push(y.x,y.y,y.z),_.push(P/r),_.push(H/a)}}for(let P=1;P<=r;P++)for(let C=1;C<=a;C++){const H=(a+1)*(P-1)+(C-1),F=(a+1)*P+(C-1),D=(a+1)*P+C,k=(a+1)*(P-1)+C;d.push(H,F,k),d.push(F,D,k)}this.setIndex(d),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(m,3)),this.setAttribute("uv",new Lt(_,2));function L(P,C,H,F,D){const k=Math.cos(P),b=Math.sin(P),T=H/C*P,B=Math.cos(T);D.x=F*(2+B)*.5*k,D.y=F*(2+B)*b*.5,D.z=F*Math.sin(T)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class wn extends ss{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ng,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tf extends ln{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const fd=new zt,cg=new j,ug=new j;class Jg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pf,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;cg.setFromMatrixPosition(e.matrixWorld),n.position.copy(cg),ug.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ug),n.updateMatrixWorld(),fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const dg=new zt,Wo=new j,hd=new j;class hE extends Jg{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,n=0){const r=this.camera,a=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),r.position.copy(Wo),hd.copy(r.position),hd.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(hd),r.updateMatrixWorld(),a.makeTranslation(-Wo.x,-Wo.y,-Wo.z),dg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dg)}}class pE extends Tf{constructor(e,n,r=0,a=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new hE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class mE extends Jg{constructor(){super(new jg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eo extends Tf{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new mE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Af extends Tf{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Cf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=fg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function fg(){return performance.now()}class gE extends wr{constructor(e=10,n=10,r=4473924,a=8947848){r=new st(r),a=new st(a);const c=n/2,u=e/n,d=e/2,h=[],m=[];for(let y=0,S=0,E=-d;y<=n;y++,E+=u){h.push(-d,0,E,d,0,E),h.push(E,0,-d,E,0,d);const M=y===c?r:a;M.toArray(m,S),S+=3,M.toArray(m,S),S+=3,M.toArray(m,S),S+=3,M.toArray(m,S),S+=3}const _=new nn;_.setAttribute("position",new Lt(h,3)),_.setAttribute("color",new Lt(m,3));const g=new qi({vertexColors:!0,toneMapped:!1});super(_,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:of}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=of);function vE({dragHint:s,boostedMsg:e}){const n=Pt.useRef(null),r=Pt.useRef(0),[a,c]=Pt.useState(!1);return Pt.useEffect(()=>{const u=n.current;if(!u)return;const d=u.clientWidth||500,h=u.clientHeight||500,m=new _f,_=new Tn(42,d/h,.1,100);_.position.set(0,1.15,7.6);const g=new gf({antialias:!0,alpha:!0});g.setSize(d,h),g.setPixelRatio(Math.min(window.devicePixelRatio,2)),g.setClearColor(0,0),u.appendChild(g.domElement);const y=new Af(8959231,.7);m.add(y);const S=new eo(2282478,2.2);S.position.set(5,6,5),m.add(S);const E=new eo(16729685,1.8);E.position.set(-5,-2,-4),m.add(E);const M=new pE(16096779,2.2,16);M.position.set(0,2.8,3.5),m.add(M);const x=new In;m.add(x);const v=new Kl(1.75,.65,1.1,6,1),L=new wn({color:99e4,roughness:.65,metalness:.35,flatShading:!0}),P=new gt(v,L);P.position.y=-1.65,x.add(P);const C=new wr(new ts(v),new qi({color:2282478,transparent:!0,opacity:.25}));P.add(C);const H=new Yo(1.38,.035,8,6),F=new Xn({color:2282478,transparent:!0,opacity:.75}),D=new gt(H,F);D.rotation.x=Math.PI/2,D.position.y=-1.07,x.add(D);const k=new yf(1.12,0),b=new wn({color:959977,emissive:561586,emissiveIntensity:.55,roughness:.18,metalness:.75,flatShading:!0}),T=new gt(k,b);T.position.y=.25,x.add(T);const B=new wr(new ts(k),new qi({color:10875900,transparent:!0,opacity:.85}));T.add(B);const ne=new ns(.56,0),J=new Xn({color:16729685,wireframe:!0,transparent:!0,opacity:.85}),ce=new gt(ne,J);T.add(ce);const fe=new gt(new Yo(1.88,.025,10,64),new Xn({color:2282478,transparent:!0,opacity:.5}));fe.rotation.x=Math.PI/2.4,fe.position.y=.25,x.add(fe);const oe=new gt(new Yo(2.26,.02,10,64),new Xn({color:16729685,transparent:!0,opacity:.45}));oe.rotation.y=Math.PI/3,oe.rotation.x=Math.PI/5,oe.position.y=.25,x.add(oe);const ue=new In;ue.position.y=.25,x.add(ue);const V=new In,de=new gt(new Fn(.68,.06,.48),new wn({color:1976635,metalness:.6,roughness:.3,flatShading:!0})),$=new gt(new Fn(.66,.44,.05),new wn({color:988970,emissive:2282478,emissiveIntensity:.45,flatShading:!0}));$.position.set(0,.23,-.22),$.rotation.x=-.18,V.add(de,$),V.position.set(2.35,.3,.4),ue.add(V);const O=new In,te=new gt(new ns(.32,0),new wn({color:16729685,emissive:12456508,emissiveIntensity:.4,flatShading:!0})),Le=new wr(new ts(new ns(.42,0)),new qi({color:16622767,transparent:!0,opacity:.7}));O.add(te,Le),O.position.set(-2.25,.55,.6),ue.add(O);const K=new In,he=new gt(new Ef(.38,0),new wn({color:1096065,emissive:366185,emissiveIntensity:.4,flatShading:!0}));K.add(he),K.position.set(.35,-.2,2.35),ue.add(K);const Se=new In,le=new gt(new Zl(.3,0),new wn({color:16096779,emissive:14251782,emissiveIntensity:.35,flatShading:!0})),Me=new wr(new ts(new Fn(.55,.55,.55)),new qi({color:16569165,transparent:!0,opacity:.5}));Se.add(le,Me),Se.position.set(-.6,.85,-2.15),ue.add(Se);const Re=new In,qe=new Qs(.18,.78,5);qe.rotateX(Math.PI/2);const wt=new gt(qe,new wn({color:1976635,metalness:.75,roughness:.25,flatShading:!0})),ct=new gt(new Fn(.88,.04,.28),new wn({color:988970,metalness:.65,roughness:.35,flatShading:!0}));ct.position.set(0,-.02,-.14);const Rt=new gt(new ns(.1,0),new Xn({color:2282478}));Rt.position.set(0,.1,.05);const X=new Qs(.09,.36,6);X.rotateX(-Math.PI/2);const Xt=new gt(X,new Xn({color:16729685,transparent:!0,opacity:.9}));Xt.position.set(0,0,-.52),Re.add(wt,ct,Rt,Xt),x.add(Re);const at=new In,ft=new gt(new Fn(.24,.2,.24),new wn({color:3359061,metalness:.7,roughness:.3,flatShading:!0})),Ke=new Fn(.42,.03,.18),Tt=new wn({color:959977,emissive:223649,emissiveIntensity:.45,flatShading:!0}),Xe=new gt(Ke,Tt);Xe.position.x=-.34;const N=new gt(Ke,Tt);N.position.x=.34;const A=new gt(new Mf(.06,8,8),new Xn({color:16096779}));A.position.y=.16,at.add(ft,Xe,N,A),x.add(at);const Q=110,ve=new Float32Array(Q*3),_e=new Float32Array(Q*3),me=[new st(2282478),new st(16729685),new st(16096779),new st(1096065)];for(let pe=0;pe<Q;pe++){const $e=1.6+Math.random()*2.8,yt=Math.random()*Math.PI*2;ve[pe*3]=Math.cos(yt)*$e,ve[pe*3+1]=-2.2+Math.random()*5.2,ve[pe*3+2]=Math.sin(yt)*$e;const Ft=me[pe%me.length];_e[pe*3]=Ft.r,_e[pe*3+1]=Ft.g,_e[pe*3+2]=Ft.b}const Be=new nn;Be.setAttribute("position",new Bn(ve,3)),Be.setAttribute("color",new Bn(_e,3));const Pe=new xf({size:.075,vertexColors:!0,transparent:!0,opacity:.85}),Ie=new Zg(Be,Pe);m.add(Ie);let ot=!1,Ee=0,Fe=0,Ze=0,Je=.08,Oe=0;const ut=pe=>{ot=!0,Ee=pe.clientX,Fe=pe.clientY,Oe=Date.now()},tt=pe=>{if(!ot)return;const $e=pe.clientX-Ee,yt=pe.clientY-Fe;Ze+=$e*.008,Je=Math.max(-.45,Math.min(.55,Je+yt*.005)),Ee=pe.clientX,Fe=pe.clientY},St=()=>{ot=!1,Date.now()-Oe<220&&(r.current=1.8,c(!0),setTimeout(()=>c(!1),1200))},W=g.domElement;W.style.cursor="grab",W.addEventListener("pointerdown",ut),window.addEventListener("pointermove",tt),window.addEventListener("pointerup",St);const be=()=>{if(!u)return;const pe=u.clientWidth||500,$e=u.clientHeight||500;_.aspect=pe/$e,_.updateProjectionMatrix(),g.setSize(pe,$e)};window.addEventListener("resize",be);let ae;const ge=new Cf,Ne=()=>{ae=requestAnimationFrame(Ne);const pe=ge.getElapsedTime();r.current*=.96;const $e=1+r.current*4;ot||(Ze+=.003*$e),x.rotation.y+=(Ze-x.rotation.y)*.08,x.rotation.x+=(Je-x.rotation.x)*.08,x.position.y=Math.sin(pe*1.4)*.14,T.rotation.y=pe*.55*(1+r.current*2),T.rotation.x=Math.sin(pe*.7)*.25,T.position.y=.25+Math.sin(pe*2.1)*.09,ce.rotation.y=-pe*1.4,fe.rotation.z=pe*.45*$e,oe.rotation.z=-pe*.35*$e,oe.rotation.x=Math.PI/5+Math.sin(pe*.6)*.12,ue.rotation.y=pe*.32*(1+r.current*1.5),V.rotation.y=-pe*.7,V.position.y=.3+Math.sin(pe*2.2)*.15,O.rotation.x=pe*.8,O.rotation.y=pe*1,K.rotation.y=pe*.9,K.position.y=-.2+Math.cos(pe*2)*.18,Se.rotation.y=-pe*.6,Se.rotation.z=pe*.4;const yt=pe*.95*(1+r.current*.9),Ft=2.85;Re.position.set(Math.cos(yt)*Ft,.55+Math.sin(pe*1.9)*.42,Math.sin(yt)*Ft),Re.rotation.set(0,-yt,Math.sin(pe*1.9)*.25+.28),Xt.scale.set(1,1,.85+Math.random()*.35+r.current*1.4);const mt=-pe*.68,cn=2.6;at.position.set(Math.cos(mt)*cn,1.15+Math.cos(pe*2.2)*.25,Math.sin(mt)*cn),at.rotation.y=-mt+Math.PI/2,A.scale.setScalar(.85+Math.sin(pe*6)*.28);const Kt=Be.getAttribute("position");for(let si=0;si<Q;si++){let Yn=Kt.getY(si)+.008*(1+r.current*2);Yn>3.2&&(Yn=-2.2),Kt.setY(si,Yn)}Kt.needsUpdate=!0,Ie.rotation.y=pe*.06,g.render(m,_)};return Ne(),()=>{cancelAnimationFrame(ae),W.removeEventListener("pointerdown",ut),window.removeEventListener("pointermove",tt),window.removeEventListener("pointerup",St),window.removeEventListener("resize",be),g.dispose(),W.parentNode===u&&u.removeChild(W)}},[]),I.jsxs("div",{className:"relative flex h-[360px] w-full flex-col items-center justify-center sm:h-[440px] lg:h-[520px]",children:[I.jsxs("div",{className:"pointer-events-none absolute inset-4 border border-cyan-400/15",children:[I.jsx("span",{className:"absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-cyan-400"}),I.jsx("span",{className:"absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-cyan-400"}),I.jsx("span",{className:"absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-cyan-400"}),I.jsx("span",{className:"absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#ff4655]"})]}),I.jsx("div",{className:"pointer-events-none absolute h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl animate-pulse-ring sm:h-80 sm:w-80"}),I.jsx("div",{className:"pointer-events-none absolute -right-4 top-12 h-40 w-40 rounded-full bg-[#ff4655]/15 blur-3xl"}),I.jsx("div",{ref:n,className:"relative z-10 h-full w-full touch-none"}),a&&I.jsx("div",{className:"pointer-events-none absolute top-7 z-20 rounded-sm border border-amber-400/60 bg-amber-500/15 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-amber-300 backdrop-blur-md",children:e}),I.jsxs("div",{className:"pointer-events-none absolute bottom-6 z-20 flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#0b1220]/80 px-3.5 py-1 font-mono text-[11px] tracking-wide text-slate-300 backdrop-blur",children:[I.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"}),s]})]})}function _E(){const s=Pt.useRef(null);return Pt.useEffect(()=>{const e=s.current;if(!e)return;const n=e.clientWidth||220,r=e.clientHeight||160,a=new _f,c=new Tn(45,n/r,.1,50);c.position.z=4.2;const u=new gf({antialias:!0,alpha:!0});u.setSize(n,r),u.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(u.domElement);const d=new eo(2282478,2);d.position.set(3,4,3);const h=new eo(16096779,1.5);h.position.set(-3,-2,2),a.add(new Af(16777215,.6),d,h);const m=new In,_=new gt(new wf(.82,.24,64,8,2,3),new wn({color:988970,emissive:947344,emissiveIntensity:.45,metalness:.7,roughness:.25,flatShading:!0})),g=new wr(new ts(new Fn(2.3,2.3,2.3)),new qi({color:16096779,transparent:!0,opacity:.35}));m.add(_,g),a.add(m);let y;const S=new Cf,E=()=>{y=requestAnimationFrame(E);const M=S.getElapsedTime();_.rotation.x=M*.65,_.rotation.y=M*.85,g.rotation.y=-M*.25,g.rotation.z=Math.sin(M*.5)*.12,u.render(a,c)};return E(),()=>{cancelAnimationFrame(y),u.dispose(),u.domElement.parentNode===e&&e.removeChild(u.domElement)}},[]),I.jsx("div",{ref:s,className:"h-36 w-full"})}const hg={study:"border-amber-400/40 bg-amber-500/15 text-amber-300",dev:"border-cyan-400/40 bg-cyan-500/15 text-cyan-300",ops:"border-emerald-400/40 bg-emerald-500/15 text-emerald-300"};function xE({section:s}){const[e,n]=Pt.useState("all"),[r,a]=Pt.useState("05"),c=[{id:"all",label:s.filterAll},{id:"dev",label:s.filterDev},{id:"ops",label:s.filterOps},{id:"study",label:s.filterStudy}],u=e==="all"?s.quests:s.quests.filter(d=>d.category===e);return I.jsxs("section",{id:"quests",className:"mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20",children:[I.jsxs("div",{className:"mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end",children:[I.jsxs("div",{children:[I.jsx("p",{className:"font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400",children:s.tag}),I.jsx("h2",{className:"mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl",children:s.title}),I.jsx("p",{className:"mt-2 max-w-2xl text-sm text-slate-400 sm:text-base",children:s.subtitle})]}),I.jsx("div",{className:"flex flex-wrap gap-2",children:c.map(d=>I.jsx("button",{onClick:()=>n(d.id),className:`hud-cut-sm cursor-pointer border px-3 py-1.5 font-mono text-xs font-semibold tracking-wider transition-all ${e===d.id?"border-cyan-400 bg-cyan-400/20 text-cyan-200":"border-slate-700/80 bg-slate-900/50 text-slate-400 hover:border-slate-500 hover:text-slate-200"}`,children:d.label},d.id))})]}),I.jsx("div",{className:"space-y-4",children:u.map(d=>{const h=r===d.id;return I.jsxs("article",{className:`hud-cut hud-panel transition-all duration-200 ${h?"border-cyan-400/45 shadow-lg shadow-cyan-500/10":"hover:border-slate-600/80"}`,children:[I.jsxs("button",{onClick:()=>a(h?null:d.id),className:"flex w-full cursor-pointer flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6",children:[I.jsxs("div",{className:"space-y-1.5",children:[I.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[11px]",children:[I.jsxs("span",{className:"text-slate-500",children:["#",d.id]}),I.jsx("span",{className:`rounded-sm border px-2 py-0.5 font-semibold tracking-wider ${hg[d.category]||hg.dev}`,children:d.badge}),I.jsx("span",{className:"text-slate-400",children:d.period}),I.jsx("span",{className:"text-slate-600",children:"•"}),I.jsx("span",{className:"text-cyan-300/90",children:d.org})]}),I.jsx("h3",{className:"text-lg font-bold text-white sm:text-xl",children:d.title}),I.jsx("p",{className:"max-w-3xl text-sm text-slate-400",children:d.summary})]}),I.jsxs("div",{className:"flex shrink-0 items-center gap-3 self-end sm:self-center",children:[I.jsx("span",{className:"hidden rounded-sm border border-slate-700/80 bg-slate-900/60 px-2.5 py-1 font-mono text-[11px] text-slate-300 lg:inline",children:d.industry}),I.jsx("span",{className:"flex h-8 w-8 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/70 text-cyan-300",children:h?I.jsx(Yv,{className:"h-4 w-4"}):I.jsx(Xv,{className:"h-4 w-4"})})]})]}),h&&I.jsxs("div",{className:"border-t border-slate-800/90 bg-slate-950/40 px-5 pb-6 pt-5 sm:px-6",children:[I.jsxs("div",{className:"mb-4 grid gap-3 sm:grid-cols-2",children:[I.jsxs("div",{className:"flex items-center gap-2.5 rounded-sm border border-slate-800 bg-slate-900/50 px-3 py-2",children:[I.jsx(n_,{className:"h-4 w-4 shrink-0 text-cyan-400"}),I.jsxs("div",{className:"font-mono text-xs",children:[I.jsxs("span",{className:"text-slate-500",children:[s.osLabel,": "]}),I.jsx("span",{className:"text-slate-200",children:d.os})]})]}),I.jsxs("div",{className:"flex items-center gap-2.5 rounded-sm border border-slate-800 bg-slate-900/50 px-3 py-2",children:[I.jsx(l_,{className:"h-4 w-4 shrink-0 text-emerald-400"}),I.jsxs("div",{className:"font-mono text-xs",children:[I.jsxs("span",{className:"text-slate-500",children:[s.roleLabel,": "]}),I.jsx("span",{className:"text-slate-200",children:d.role})]})]})]}),I.jsxs("div",{className:"mb-5",children:[I.jsxs("div",{className:"mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-slate-400",children:[I.jsx(a_,{className:"h-3.5 w-3.5 text-cyan-400"}),s.tasksLabel]}),I.jsx("ul",{className:"space-y-2 text-sm text-slate-300",children:d.tasks.map((m,_)=>I.jsxs("li",{className:"flex gap-2.5",children:[I.jsx("span",{className:"mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"}),I.jsx("span",{className:"leading-relaxed",children:m})]},_))})]}),I.jsxs("div",{children:[I.jsxs("div",{className:"mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-slate-400",children:[I.jsx(s_,{className:"h-3.5 w-3.5 text-amber-400"}),s.stackLabel]}),I.jsx("div",{className:"flex flex-wrap gap-1.5",children:d.stack.map(m=>I.jsx("span",{className:"rounded-sm border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-cyan-200",children:m},m))})]})]})]},d.id)})})]})}function Il(s=1976635,e=2282478,n=1){const r=new In,a=new Qs(.28,1.35,5);a.rotateX(Math.PI/2);const c=new wn({color:s,roughness:.35,metalness:.72,flatShading:!0}),u=new gt(a,c);r.add(u);const d=new wr(new ts(a),new qi({color:e,transparent:!0,opacity:.45}));u.add(d);const h=new Fn(1.55,.06,.48),m=new wn({color:988970,roughness:.4,metalness:.65,flatShading:!0}),_=new gt(h,m);_.position.set(0,-.04,-.22),r.add(_);const g=new Fn(.06,.28,.36),y=new Xn({color:e}),S=new gt(g,y);S.position.set(-.76,.08,-.24),S.rotation.z=-.25;const E=new gt(g,y);E.position.set(.76,.08,-.24),E.rotation.z=.25,r.add(S,E);const M=new ns(.16,0);M.scale(.85,.65,1.5);const x=new gt(M,new Xn({color:e,transparent:!0,opacity:.85}));x.position.set(0,.14,.08),r.add(x);const v=new Qs(.15,.62,6);v.rotateX(-Math.PI/2);const L=new Xn({color:e,transparent:!0,opacity:.85}),P=new gt(v,L);return P.position.set(0,0,-.92),r.add(P),r.scale.setScalar(n),r.userData.flame=P,r}function yE(){const s=Pt.useRef(null);return Pt.useEffect(()=>{const e=s.current;if(!e)return;const n=new _f;n.fog=new vf(461588,.022);const r=new Tn(58,window.innerWidth/window.innerHeight,.1,140);r.position.set(0,0,20);const a=new gf({antialias:!0,alpha:!0});a.setSize(window.innerWidth,window.innerHeight),a.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),a.setClearColor(0,0),e.appendChild(a.domElement);const c=new Af(9684477,.85),u=new eo(2282478,2);u.position.set(12,10,14);const d=new eo(16729685,1.4);d.position.set(-14,-8,-10),n.add(c,u,d);const h=650,m=new Float32Array(h*3),_=new Float32Array(h*3),g=[new st(14870768),new st(2282478),new st(8246268),new st(16569165),new st(16739191)];for(let $=0;$<h;$++){m[$*3]=(Math.random()-.5)*90,m[$*3+1]=(Math.random()-.5)*60,m[$*3+2]=-Math.random()*75+15;const O=g[Math.floor(Math.random()*g.length)];_[$*3]=O.r,_[$*3+1]=O.g,_[$*3+2]=O.b}const y=new nn;y.setAttribute("position",new Bn(m,3)),y.setAttribute("color",new Bn(_,3));const S=new xf({size:.22,vertexColors:!0,transparent:!0,opacity:.82}),E=new Zg(y,S);n.add(E);const M=new gE(110,44,947344,988970);M.position.y=-14,M.position.z=-18,M.material.transparent=!0,M.material.opacity=.28,n.add(M);const x=[],v=new Zl(.65,0);for(let $=0;$<16;$++){const O=new wn({color:988970,roughness:.78,metalness:.25,flatShading:!0}),te=new gt(v,O),Le=new wr(new ts(v),new qi({color:$%3===0?2282478:$%3===1?4674921:16729685,transparent:!0,opacity:.28}));te.add(Le),te.position.set((Math.random()-.5)*44,(Math.random()-.5)*26,-6-Math.random()*34);const K=.45+Math.random()*1.15;te.scale.setScalar(K),te.userData={rx:(Math.random()-.5)*.4,ry:(Math.random()-.5)*.5,baseY:te.position.y,phase:Math.random()*Math.PI*2},n.add(te),x.push(te)}const L=[{mesh:Il(1976635,2282478,1.05),speed:.085,yBase:5.5,zBase:-6,xAmp:26,phase:0},{mesh:Il(2042167,16729685,.85),speed:-.068,yBase:-4.2,zBase:-12,xAmp:30,phase:2.1},{mesh:Il(988970,16096779,.72),speed:.055,yBase:1.5,zBase:-18,xAmp:34,phase:4},{mesh:Il(1976635,1096065,.65),speed:-.095,yBase:8.5,zBase:-16,xAmp:32,phase:1.2}];L.forEach($=>n.add($.mesh));const P=[],C=new Sf(.4,.56,32),H=new j,F=($,O)=>{const te=$/window.innerWidth*2-1,Le=-(O/window.innerHeight)*2+1;H.set(te,Le,.5).unproject(r);const K=H.sub(r.position).normalize(),he=-r.position.z/K.z,Se=r.position.clone().add(K.multiplyScalar(he*.65)),le=[2282478,16729685,16096779][Math.floor(Math.random()*3)],Me=new Xn({color:le,side:Ai,transparent:!0,opacity:.75}),Re=new gt(C,Me);Re.position.copy(Se),n.add(Re),P.push({mesh:Re,age:0})},D={x:0,y:0,tx:0,ty:0};let k=window.scrollY||0,b=0,T=!1,B=0;const ne=$=>{T=!!$.detail,T&&(b=2.6,F(window.innerWidth*.5,window.innerHeight*.5))},J=$=>{D.tx=$.clientX/window.innerWidth*2-1,D.ty=-($.clientY/window.innerHeight)*2+1},ce=$=>{b=Math.min(2.2,b+1),F($.clientX,$.clientY)},fe=()=>{k=window.scrollY||0},oe=()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("pointermove",J,{passive:!0}),window.addEventListener("pointerdown",ce,{passive:!0}),window.addEventListener("scroll",fe,{passive:!0}),window.addEventListener("sd-overdrive",ne),window.addEventListener("resize",oe);let ue;const V=new Cf,de=()=>{ue=requestAnimationFrame(de);const $=Math.min(V.getDelta(),.05),O=V.getElapsedTime();D.x+=(D.tx-D.x)*.05,D.y+=(D.ty-D.y)*.05,b*=.94,T&&(B+=$,B>1.25&&(B=0,F(window.innerWidth*(.2+Math.random()*.6),window.innerHeight*(.2+Math.random()*.6))));const te=Math.max(1,document.body.scrollHeight-window.innerHeight),Le=Math.min(1,k/te);r.position.x=D.x*2.4,r.position.y=D.y*1.6-Le*3.8,r.lookAt(D.x*.8,D.y*.5-Le*3.2,-16);const K=y.getAttribute("position"),Se=((T?.34:.045)+b*.42)*($*60);for(let le=0;le<h;le++){let Me=K.getZ(le)+Se;Me>18&&(Me=-60),K.setZ(le,Me)}K.needsUpdate=!0,M.position.z=-18+O*2.4%2.5;for(const le of x)le.rotation.x+=le.userData.rx*$,le.rotation.y+=le.userData.ry*$,le.position.y=le.userData.baseY+Math.sin(O*.6+le.userData.phase)*.45;for(const le of L){const Me=(O*le.speed+le.phase)%2,Re=Me<0?Me+2:Me,qe=le.speed>=0?1:-1,wt=(Re-1)*le.xAmp*qe,ct=le.yBase+Math.sin(O*.9+le.phase)*1.8,Rt=le.zBase+Math.cos(O*.5+le.phase)*3.5;le.mesh.position.set(wt,ct,Rt),le.mesh.rotation.set(Math.cos(O*.9+le.phase)*.14,qe>0?Math.PI/2:-Math.PI/2,Math.sin(O*.9+le.phase)*.35+D.y*.15);const X=le.mesh.userData.flame;if(X){const Xt=.8+Math.random()*.4+b*.9+(T?1.15:0);X.scale.set(1,1,Xt)}}for(let le=P.length-1;le>=0;le--){const Me=P[le];Me.age+=$;const Re=1+Me.age*7.5;Me.mesh.scale.setScalar(Re),Me.mesh.material.opacity=Math.max(0,.75*(1-Me.age/.85)),Me.age>=.85&&(n.remove(Me.mesh),Me.mesh.material.dispose(),P.splice(le,1))}a.render(n,r)};return de(),()=>{cancelAnimationFrame(ue),window.removeEventListener("pointermove",J),window.removeEventListener("pointerdown",ce),window.removeEventListener("scroll",fe),window.removeEventListener("sd-overdrive",ne),window.removeEventListener("resize",oe),a.dispose(),a.domElement.parentNode===e&&e.removeChild(a.domElement)}},[]),I.jsx("div",{ref:s,"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0 overflow-hidden"})}const pd=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];function md(){try{const s=window.AudioContext||window.webkitAudioContext;if(!s)return;const e=new s,n=e.currentTime,r=[523.25,659.25,783.99,1046.5];r.forEach((a,c)=>{const u=e.createOscillator(),d=e.createGain();u.type=c===r.length-1?"triangle":"sine",u.frequency.setValueAtTime(a,n+c*.085),d.gain.setValueAtTime(.001,n+c*.085),d.gain.exponentialRampToValueAtTime(.11,n+c*.085+.02),d.gain.exponentialRampToValueAtTime(.001,n+c*.085+.45),u.connect(d),d.connect(e.destination),u.start(n+c*.085),u.stop(n+c*.085+.48)})}catch{}}function SE({lang:s,open:e,overdrive:n,triggerSource:r,onUnlock:a,onClose:c,onToggleOverdrive:u}){const d=Pt.useRef(0),h=Pt.useRef(""),[m,_]=Pt.useState(0),g=s==="jp"?{kicker:"シークレット実績解除 // PROTOCOL ACE",title:"隠し開発ルームを発見！",subtitle:"通常の採用ページではなく、好奇心あふれる探索者だけが到達できる「LV.99 オーバードライブ・モード」を起動しました。",methodLabel:"解除ルート",noteTitle:"S.D からのシークレットメモ",noteBody:"まだ実務は LV.01 のスタート地点ですが、夜に LeetCode を解いたり、3Dモデリングをいじったり、Valorant でエイムを磨いたりしながら毎日コツコツ成長中です。このイースターエッグを見つけてくれてありがとう！",keepBtn:"ハイパーワープを維持して閉じる",resetBtn:"LV.01 に戻す",closeBtn:"閉じる",statusOn:"OVERDRIVE: ON (LV.99 プレビュー)",statusOff:"OVERDRIVE: OFF (LV.01 通常モード)",triggerNames:{clicks:"LV.01 バッジ 5連タップ",konami:"コナミコマンド (↑↑↓↓←→←→BA)",code:"シークレットワード「ACE」"}}:{kicker:"SECRET ACHIEVEMENT UNLOCKED // PROTOCOL ACE",title:"You Found the Hidden Dev Room!",subtitle:"Most visitors only scroll through the starter build. You triggered the secret LV.99 Overdrive Mode.",methodLabel:"UNLOCKED VIA",noteTitle:"SECRET DEV NOTE FROM S.D",noteBody:"Still honestly at LV.01 in my career — grinding LeetCode, experimenting with 3D modeling, and chasing crisp Valorant rounds after hours. Thanks for poking around and finding this easter egg!",keepBtn:"KEEP HYPER-WARP ON",resetBtn:"RETURN TO LV.01",closeBtn:"CLOSE",statusOn:"OVERDRIVE: ON (LV.99 PREVIEW)",statusOff:"OVERDRIVE: OFF (LV.01 STARTER)",triggerNames:{clicks:"LV.01 Badge ×5 Combo",konami:"Konami Code (↑↑↓↓←→←→BA)",code:'Secret Keyword "ACE"'}};return Pt.useEffect(()=>{const y=S=>{if(S.target&&["INPUT","TEXTAREA"].includes(S.target.tagName))return;const E=S.key.length===1?S.key.toLowerCase():S.key;if(E===pd[d.current]){if(d.current+=1,d.current===pd.length){d.current=0,md(),_(M=>M+1),a("konami");return}}else d.current=E===pd[0]?1:0;E.length===1&&/[a-z0-9]/.test(E)&&(h.current=(h.current+E).slice(-6),(h.current.endsWith("ace")||h.current.endsWith("lv99"))&&(h.current="",md(),_(M=>M+1),a("code")))};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[a]),Pt.useEffect(()=>{window.dispatchEvent(new CustomEvent("sd-overdrive",{detail:n}))},[n]),Pt.useEffect(()=>{e&&r==="clicks"&&(md(),_(y=>y+1))},[e,r]),e?I.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md",role:"dialog","aria-modal":"true",children:I.jsxs("div",{className:"hud-cut relative w-full max-w-lg overflow-hidden border border-amber-400/60 bg-[#0b1220]/95 p-6 shadow-2xl shadow-amber-500/20 sm:p-7",children:[I.jsx("div",{className:"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-amber-300 to-[#ff4655]"}),I.jsx("button",{onClick:c,className:"absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-slate-700 text-slate-400 transition-colors hover:border-amber-400/60 hover:text-amber-200","aria-label":g.closeBtn,children:I.jsx(_g,{className:"h-4 w-4"})}),I.jsxs("div",{className:"mb-3 inline-flex items-center gap-2 rounded-sm border border-amber-400/50 bg-amber-500/15 px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-amber-300",children:[I.jsx(Zv,{className:"h-3.5 w-3.5"}),g.kicker]}),I.jsx("h2",{className:"text-2xl font-bold tracking-tight text-white sm:text-3xl",children:g.title}),I.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-300",children:g.subtitle}),I.jsxs("div",{className:"mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]",children:[I.jsxs("span",{className:"rounded-sm border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-slate-300",children:[I.jsxs("span",{className:"text-slate-500",children:[g.methodLabel,": "]}),I.jsx("span",{className:"text-cyan-300",children:g.triggerNames[r]||g.triggerNames.clicks})]}),I.jsx("span",{className:`rounded-sm border px-2.5 py-1 font-semibold ${n?"border-amber-400/50 bg-amber-500/15 text-amber-300":"border-slate-700 bg-slate-900/80 text-slate-400"}`,children:n?g.statusOn:g.statusOff})]}),I.jsxs("div",{className:"hud-cut-sm mt-5 border border-cyan-400/30 bg-slate-950/60 p-4",children:[I.jsxs("div",{className:"mb-1.5 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-cyan-300",children:[I.jsx(vg,{className:"h-3.5 w-3.5"}),g.noteTitle]}),I.jsx("p",{className:"text-xs leading-relaxed text-slate-300 sm:text-sm",children:g.noteBody})]}),I.jsxs("div",{className:"mt-6 flex flex-wrap gap-3",children:[I.jsxs("button",{onClick:()=>{n||u(!0),c()},className:"hud-cut-sm inline-flex cursor-pointer items-center gap-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-cyan-300 px-4 py-2 font-mono text-xs font-bold tracking-wider text-slate-950 transition-all hover:brightness-110",children:[I.jsx(u_,{className:"h-3.5 w-3.5"}),g.keepBtn]}),I.jsxs("button",{onClick:()=>{u(!1),c()},className:"hud-cut-sm inline-flex cursor-pointer items-center gap-2 border border-slate-600 bg-slate-900/80 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-slate-200 transition-colors hover:border-slate-400",children:[I.jsx(r_,{className:"h-3.5 w-3.5"}),g.resetBtn]})]}),I.jsxs("div",{className:"mt-4 font-mono text-[10px] tracking-widest text-slate-500",children:["TRANSMISSION #",m," // GG WP"]})]})}):null}const ME={en:{meta:{sheetDate:"SKILL SHEET · OCT 2026",langToggle:"日本語",status:"OPEN TO JUNIOR ROLES",server:"SERVER: JP-YOKOHAMA"},nav:{spawn:"START",stats:"STATS",quests:"QUEST LOG",loadout:"LOADOUT",certs:"BADGES",origin:"ABOUT"},hero:{kicker:"CLASS: ROOKIE DEVELOPER · STARTER BUILD",titleTop:"HELLO, I AM",name:"Dipen",levelBadge:"LV. 01",rankTitle:"IRON → BRONZE IN PROGRESS",tagline:"Early-career engineer building foundations in Python, Web Scraping, AI Prototyping, and Japanese (JLPT N1 eq.). Still at the start of the campaign — grinding daily to level up.",xpLabel:"CAREER XP",xpValue:"240 / 1,000 XP",xpNote:"Next Level: Full-Stack & Cloud Security",primaryCta:"VIEW QUEST LOG",secondaryCta:"CHARACTER SHEET",dragHint:"Drag to rotate · Click core to boost XP spin",boostedMsg:"SPIN BOOSTED! +10 CURIOSITY"},quickFacts:[{label:"PLAYER",value:"Dipen(24 · Male)"},{label:"BORN",value:"Aug 2002"},{label:"SPAWN POINT",value:"Isogo, Yokohama"},{label:"STATIONS",value:"Kamiooka / Byobugaura / Isogo"},{label:"EDUCATION",value:"Marwadi Univ. · Computer Eng."},{label:"LANGUAGE",value:"NAT 1Q (≒ JLPT N1)"}],statsSection:{tag:"01 // CHARACTER SHEET",title:"Starter Stats & Attributes",subtitle:"Honest early-career numbers. No inflated senior claims — just real foundations built through internships, scraping work, and daily self-study.",attributesTitle:"BASE ATTRIBUTES",attributes:[{name:"Python & Automation",level:"LV.03",pct:64,color:"cyan",note:"Scraping, scripts, LeetCode"},{name:"Web Scraping & Data",level:"LV.03",pct:68,color:"emerald",note:"Scrapy, Playwright, Selenium, Puppeteer"},{name:"Japanese Comm. (N1 eq.)",level:"LV.04",pct:76,color:"amber",note:"Strong spoken fluency, active study in specs/kanji"},{name:"Web & AI Prototyping",level:"LV.02",pct:46,color:"coral",note:"React, Flask, Astro, Hugging Face, PyTorch"},{name:"Cloud & Security Basics",level:"LV.01",pct:34,color:"cyan",note:"AWS/Google certs, studying for IT Passport & EXIN"}],hobbiesTitle:"PASSIVE TRAITS / HOBBIES",hobbies:[{name:"Python",icon:"code"},{name:"Computer Knowledge",icon:"cpu"},{name:"Problem Solving",icon:"puzzle"},{name:"Valorant",icon:"crosshair"},{name:"3D Modeling",icon:"box"}],educationTitle:"ORIGIN / ACADEMY",education:{school:"Marwadi University",faculty:"Faculty of Computer Engineering",graduated:"Graduated July 2024",note:"Built core fundamentals in computer engineering, software, cybersecurity awareness, and team tech events."}},questsSection:{tag:"02 // QUEST LOG",title:"Experience & Missions",subtitle:"7 logged entries from my resume — covering internships, web scraping development, campus IT ops, and ongoing self-study.",filterAll:"ALL",filterDev:"SCRAPING & AI",filterOps:"IT SUPPORT",filterStudy:"SELF-STUDY",osLabel:"OS",roleLabel:"ROLE",stackLabel:"EQUIPPED TOOLS",tasksLabel:"OBJECTIVES COMPLETED",quests:[{id:"01",category:"study",badge:"ACTIVE GRIND",period:"Oct 2024 – Present (1 yr 9 mos)",industry:"Self-Study",title:"Continuous Level-Up & Self-Study",org:"Solo Campaign",os:"Windows / Linux",role:"Self-Directed Learner",summary:"Daily practice in algorithms, Japanese business communication, and cloud/security certifications to bridge into full-scale engineering roles.",tasks:["Python: Solving LeetCode algorithm & data structure challenges for efficient, maintainable code and coding test readiness.","Japanese: NAT-TEST 1Q (≒ JLPT N1) achieved. Strong in spoken communication; studying kanji & vocabulary for specs and business chat.","Certifications: Completed Google Cybersecurity, AWS Cloud Technology Consultant, and preparing for IT Passport & EXIN."],stack:["Python","LeetCode","Japanese N1","Cloud","Security"]},{id:"02",category:"dev",badge:"MAIN QUEST",period:"Jun 2024 – Oct 2024 (5 mos)",industry:"IT Industry",title:"E-Commerce Web Scraping Development",org:"Algomix",os:"Linux Mint",role:"Member",summary:"Built and maintained automated scraping pipelines to collect product information from dynamic e-commerce websites.",tasks:["Pre-research: Investigated acquisition methods and inspected product structures via CSS selectors.","Scraping logic design: Designed collection architecture and implemented Python scraping scripts.","Data extraction: Structured extracted product data and ran JavaScript helpers for dynamic pages.","Bug fixing & automation: Analyzed errors, patched code, and configured trigger-based automated runs."],stack:["Python","JavaScript","HTML","CSS","MongoDB","Scrapy","Playwright","Selenium","Puppeteer","Git","GitHub","Skype"]},{id:"03",category:"dev",badge:"MAIN QUEST",period:"Jun 2024 – Oct 2024 (5 mos)",industry:"IT Industry",title:"Map Information Site Scraping (Google Maps)",org:"Algomix",os:"Linux Mint",role:"Member",summary:"Developed scraping workflows to extract store and location details from JavaScript-rendered map interfaces.",tasks:["Pre-research: Analyzed methods for retrieving store and location data from map pages.","Design & dev: Built extraction logic handling JavaScript-rendered dynamic content.","Data handling: Extracted, cleaned, and organized store/location records with Python & JS scripts.","Error handling: Monitored collection status, investigated failures, and applied code fixes."],stack:["Python","JavaScript","HTML","CSS","MongoDB","Scrapy","Playwright","Selenium","Puppeteer","Git","GitHub"]},{id:"04",category:"dev",badge:"MAIN QUEST",period:"Jun 2024 – Oct 2024 (5 mos)",industry:"IT Industry",title:"Stock & Industry Data Web Scraping",org:"Algomix",os:"Linux Mint",role:"Member",summary:"Engineered periodic scraping scripts to gather, format, and store stock market and industry datasets.",tasks:["Pre-research: Investigated stock price and industry data sources and checked site layout/availability.","Logic design: Architected Python scraping code tailored to each site structure.","Periodic collection: Designed scheduled data acquisition routines and formatted/stored output data.","Maintenance: Checked collection health, debugged errors, and updated scripts as needed."],stack:["Python","JavaScript","HTML","CSS","MongoDB","Scrapy","Playwright","Selenium","Puppeteer","Git","GitHub","Skype"]},{id:"05",category:"dev",badge:"PARTY QUEST",period:"Jan 2024 – May 2024 (5 mos)",industry:"IT Consulting",title:"Sentiment Analysis AI Web Service",org:"Inara Consultancy Services",os:"Windows 11 / Linux",role:"Programming, Scraping, AI Validation & Team Dev",summary:"Built a full-stack AI prototype that accepts an SNS post URL, scrapes comments, runs RoBERTa sentiment analysis, and visualizes results.",tasks:["Input layer: Developed a React frontend to submit SNS post URLs to a Flask backend.","Collection & preprocessing: Auto-accessed posts (including auto-login), scraped comments via Scrapy/Puppeteer, cleaned and saved to MongoDB.",'AI processing: Used Hugging Face pretrained "Twitter RoBERTa" to classify comments as Positive / Negative / Neutral in JSON.',"UI & QA: Integrated Astro, React, Flask, and Tailwind CSS for result display; tested accuracy and escalated blockers via Teams/Skype."],stack:["Python","JavaScript","React","Astro","Flask","Tailwind","MongoDB","Scrapy","Puppeteer","Git","GitLab","Teams"]},{id:"06",category:"dev",badge:"R&D QUEST",period:"Jan 2024 – May 2024 (5 mos)",industry:"IT Consulting (Intern)",title:"GPT-2 / Nano GPT Model Research",org:"Inara Consultancy Services",os:"Windows 11 / Linux",role:"Programming, AI Research & Verification",summary:"Explored transformer architectures and training pipelines by implementing and testing GPT-2 / Nano GPT under resource constraints.",tasks:["Researched GPT-2 and Nano GPT architectures and training approaches.","Implemented and verified AI models in Python using PyTorch, NumPy, and Pandas.","Documented limitations and issues encountered under local compute and training constraints."],stack:["Python","PyTorch","NumPy","Pandas","Teams","Skype"]},{id:"07",category:"ops",badge:"SUPPORT QUEST",period:"Jun 2023 – Sep 2024",industry:"IT & Education / Campus",title:"Campus Tech Event IT Support & PMO Assistant",org:"Marwadi University",os:"Windows",role:"Technical Support / PMO Assistant",summary:"Supported live hardware/network troubleshooting and cross-team schedule coordination for campus engineering presentation events.",tasks:["Live tech support: Handled projectors, AV, network connections, and backstage equipment checks during presentations.","Progress & recovery: Coordinated schedules across engineering teams (CS, Civil, etc.) and built rapid recovery plans for delays/withdrawals.","Documentation & guidance: Supported cybersecurity-related topic selection and prepared regular reports for faculty using Office tools."],stack:["Windows","PowerPoint","Excel","Word","Troubleshooting","PMO Support"]}]},loadoutSection:{tag:"03 // INVENTORY & LOADOUT",title:"Tech Stack & Tools",subtitle:"Weapons and utilities currently unlocked in my starter inventory.",groups:[{title:"LANGUAGES & MARKUP",tier:"EQUIPPED",items:["Python","JavaScript","HTML","CSS"]},{title:"SCRAPING & AUTOMATION",tier:"PRIMARY",items:["Scrapy","Playwright","Selenium","Puppeteer"]},{title:"WEB & AI FRAMEWORKS",tier:"GROWING",items:["React","Astro","Flask","Tailwind CSS","PyTorch","NumPy","Pandas","Twitter RoBERTa"]},{title:"DATA, OS & COLLAB",tier:"UTILITY",items:["MongoDB","Linux Mint","Windows 11","Git","GitHub","GitLab","Teams","Skype"]}]},certsSection:{tag:"04 // ACHIEVEMENTS & ROADMAP",title:"Unlocked Badges & Next Targets",unlockedTitle:"UNLOCKED CERTIFICATIONS (7)",upcomingTitle:"UPCOMING QUESTS (2)",unlocked:[{name:"NAT-TEST 1Q (≒ JLPT N1)",issuer:"Japanese Proficiency",date:"Jun 2026",rarity:"LEGENDARY"},{name:"AWS Cloud Technology Consultant",issuer:"AWS",date:"Feb 2026",rarity:"EPIC"},{name:"Google Cybersecurity",issuer:"Google",date:"Feb 2026",rarity:"EPIC"},{name:"Career Essentials in Software Development",issuer:"Microsoft & LinkedIn",date:"Jul 2023",rarity:"RARE"},{name:"Python Programming",issuer:"HackerRank",date:"Jul 2023",rarity:"RARE"},{name:"Problem Solving",issuer:"HackerRank",date:"Jul 2023",rarity:"RARE"},{name:"Google Cloud Essentials",issuer:"Google",date:"Jan 2023",rarity:"COMMON"}],upcoming:[{name:"IT Passport (ITパスポート)",target:"Target: Jan 2027",status:"IN PROGRESS",pct:45},{name:"EXIN Information Security Foundation",target:"Target: Feb 2027",status:"PLANNED",pct:20}]},originSection:{tag:"05 // PLAYER LORE & MINDSET",title:"Why I Keep Grinding",blocks:[{heading:"Foundations Built Through Real Work",body:"I built my core development foundation mainly through web scraping and AI-related work. At Algomix, I tackled e-commerce, map, and industry data scraping — learning through trial and error how to handle dynamic sites and build stable, automated pipelines."},{heading:"Lessons from Team Development",body:"At Inara Consultancy Services, I worked on Python scraping and a sentiment analysis AI web app. I learned the importance of active team communication, sharing information clearly, and taking ownership of my assigned tasks."},{heading:"Looking Ahead (LV.01 → Next Tier)",body:"I am still early in my career and actively studying web engineering, cloud, and security every day. I value facing each task sincerely, learning from teammates, and leveling up step by step."}],footerNote:"Dipen · Yokohama, Kanagawa · Built with React, Three.js & Tailwind CSS",cta:"BACK TO TOP"}},jp:{meta:{sheetDate:"SKILL SHEET · 2026年10月",langToggle:"ENGLISH",status:"ジュニアエンジニア募集中",server:"SERVER: JP-YOKOHAMA"},nav:{spawn:"START",stats:"ステータス",quests:"業務実績",loadout:"スキル構成",certs:"資格",origin:"自己PR"},hero:{kicker:"CLASS: ルーキーエンジニア · スタータービルド",titleTop:"はじめまして、",name:"Dipen",levelBadge:"LV. 01",rankTitle:"IRON → BRONZE 育成中",tagline:"Python・Webスクレイピング・AIプロトタイプ開発・日本語（NAT-TEST 1級 ≒ JLPT N1）を軸に、実務の基礎を築いている若手エンジニアです。まだキャリアのスタート地点ですが、毎日コツコツと成長を続けています。",xpLabel:"CAREER XP",xpValue:"240 / 1,000 XP",xpNote:"次の目標: Web開発・クラウド・セキュリティ強化",primaryCta:"業務実績を見る",secondaryCta:"ステータスを見る",dragHint:"ドラッグで回転 · 中央コアをクリックでブースト",boostedMsg:"ブースト発動！ +10 探究心"},quickFacts:[{label:"氏名",value:"Dipen（24歳・男性）"},{label:"生年月日",value:"2002年8月"},{label:"現住所",value:"神奈川県横浜市磯子区"},{label:"最寄駅",value:"上大岡 / 屏風浦 / 磯子"},{label:"学歴",value:"マルワディ大学・コンピュータ工学部"},{label:"語学力",value:"NAT-TEST 1級（≒ JLPT N1）"}],statsSection:{tag:"01 // キャラクターシート",title:"現在のステータス・特性",subtitle:"背伸びをせず、今の自分の実力をそのまま可視化しました。実務と自己学習で積み上げた基礎力をもとに、着実にレベルアップ中です。",attributesTitle:"基本パラメータ",attributes:[{name:"Python・自動化",level:"LV.03",pct:64,color:"cyan",note:"スクレイピング、スクリプト作成、LeetCode"},{name:"Webスクレイピング・データ",level:"LV.03",pct:68,color:"emerald",note:"Scrapy, Playwright, Selenium, Puppeteer"},{name:"日本語コミュニケーション（N1相当）",level:"LV.04",pct:76,color:"amber",note:"会話が得意。業務文書・漢字語彙も継続強化中"},{name:"Web・AIプロトタイプ",level:"LV.02",pct:46,color:"coral",note:"React, Flask, Astro, Hugging Face, PyTorch"},{name:"クラウド・セキュリティ基礎",level:"LV.01",pct:34,color:"cyan",note:"AWS/Google資格取得済み。ITパスポート等学習中"}],hobbiesTitle:"得意分野 / スポーツ / 趣味",hobbies:[{name:"Python",icon:"code"},{name:"コンピュータ知識",icon:"cpu"},{name:"問題解決",icon:"puzzle"},{name:"Valorant",icon:"crosshair"},{name:"3Dモデリング",icon:"box"}],educationTitle:"学歴 / オリジン",education:{school:"マルワディ大学",faculty:"コンピュータ工学部",graduated:"2024年7月 卒業",note:"コンピュータ工学の基礎に加え、サイバーセキュリティ意識や学内技術イベントでの運営・サポートを経験。"}},questsSection:{tag:"02 // 業務実績表（クエストログ）",title:"経験・プロジェクト一覧",subtitle:"職務経歴書に記載の全7項目。Webスクレイピング開発、AI Webサービス、学内ITサポート、継続中の自己学習を収録しています。",filterAll:"すべて",filterDev:"開発・AI",filterOps:"ITサポート",filterStudy:"自己学習",osLabel:"使用OS",roleLabel:"役割",stackLabel:"言語 / DB / ツール",tasksLabel:"主な業務内容",quests:[{id:"01",category:"study",badge:"継続中",period:"2024年10月 ～ 現在（1年9か月）",industry:"自己学習",title:"自己学習（Python・日本語・資格取得）",org:"ソロキャンペーン",os:"Windows / Linux",role:"自己学習",summary:"アルゴリズム演習、業務向け日本語コミュニケーション、クラウド・セキュリティ資格の取得に向けて継続的に学習中。",tasks:["Python：LeetCodeを活用したアルゴリズム・データ構造演習、効率的かつ保守性の高いコード設計、コーディングテスト対策。","語学学習（日本語）：日本語能力試験N1相当取得済み。スムーズな口頭コミュニケーションが得意で、仕様書・チャット用の漢字や語彙を強化中。","資格取得：Google Cybersecurity / AWS Cloud Technology Consultant取得済み。ITパスポート・EXINに向けて準備中。"],stack:["Python","LeetCode","日本語 N1","Cloud","Security"]},{id:"02",category:"dev",badge:"メインクエスト",period:"2024年6月 ～ 2024年10月（5ヶ月）",industry:"IT業界",title:"ECサイト向けWebスクレイピング開発",org:"Algomix",os:"Linux Mint",role:"メンバー",summary:"ECサイトの商品情報を自動取得するためのスクレイピングロジック設計、実装、エラー対応を担当。",tasks:["事前調査：取得方法の調査、CSSでの商品情報構造確認。","スクレイピングロジック設計：構成設計およびPythonでのコード作成。","情報取得：コードからの情報整理、JavaScriptでのスクリプト実行。","不具合修正・自動化：データ取得状況確認、エラー解析、コード修正、トリガー設定による自動取得処理構築。"],stack:["Python","JavaScript","HTML","CSS","MongoDB","Scrapy","Playwright","Selenium","Puppeteer","Git","GitHub","Skype"]},{id:"03",category:"dev",badge:"メインクエスト",period:"2024年6月 ～ 2024年10月（5ヶ月）",industry:"IT業界",title:"地図情報サイト（Google Maps）向けスクレイピング開発",org:"Algomix",os:"Linux Mint",role:"メンバー",summary:"動的レンダリングされる地図情報サイトから店舗・位置情報を取得する処理を設計・実装。",tasks:["事前調査：地図サイトからの情報取得方法調査、店舗・位置情報の確認。","設計・開発：情報取得の仕組み設計、JavaScriptで表示される動的情報への対応。","情報取得・整理：店舗・位置情報の取得、データ整理、JavaScriptスクリプト実行。","不具合修正：取得状況確認、エラー解析、コード修正。"],stack:["Python","JavaScript","HTML","CSS","MongoDB","Scrapy","Playwright","Selenium","Puppeteer","Git","GitHub"]},{id:"04",category:"dev",badge:"メインクエスト",period:"2024年6月 ～ 2024年10月（5ヶ月）",industry:"IT業界",title:"株式・業界情報サイト向けWebスクレイピング開発",org:"Algomix",os:"Linux Mint",role:"メンバー",summary:"株価・業界データを定期的に収集・整形・保存するためのスクレイピング処理を構築・保守。",tasks:["事前調査：株価情報や業界データの取得方法調査、掲載内容・取得状況確認。","ロジック設計：構成設計およびPythonでのコード作成。","情報取得・保存：定期取得の仕組み設計、サイト構成に応じた取得処理、データ形式整理と保存。","不具合修正：データ取得状況確認、エラー解析、コード修正。"],stack:["Python","JavaScript","HTML","CSS","MongoDB","Scrapy","Playwright","Selenium","Puppeteer","Git","GitHub","Skype"]},{id:"05",category:"dev",badge:"パーティクエスト",period:"2024年1月 ～ 2024年5月（5ヶ月）",industry:"コンサルIT",title:"感情分析Webサービス開発",org:"Inara Consultancy Services",os:"Windows 11 / Linux",role:"プログラミング実装・データ収集/前処理・AI検証・チーム開発",summary:"SNS投稿URLを入力するとコメントを自動収集し、Hugging Faceの「Twitter RoBERTa」で感情分析結果を表示するWebサービスを開発。",tasks:["データ入力：Reactでフロントエンドを構築し、URLをFlaskバックエンドへ送信。","データ収集・処理：Pythonでの自動アクセス・ログイン、Scrapy/Puppeteerでのコメント収集、MongoDB保存・前処理。","AI感情分析：Twitter RoBERTaでPositive / Negative / Neutral分類しJSON形式でMongoDB保存。","結果表示・連携：Astro / React / Flask / Tailwind CSSでUI構築。Teams/Skypeでの非同期連携と迅速なエスカレーションを実施。"],stack:["Python","JavaScript","React","Astro","Flask","Tailwind","MongoDB","Scrapy","Puppeteer","Git","GitLab","Teams"]},{id:"06",category:"dev",badge:"研究クエスト",period:"2024年1月 ～ 2024年5月（5ヶ月）",industry:"コンサルITインターン",title:"GPT-2／Nano GPT AIモデル調査・研究",org:"Inara Consultancy Services",os:"Windows 11 / Linux",role:"プログラミング実装・AIモデル調査/検証・チーム開発",summary:"リソース制約下でのGPT-2 / Nano GPTモデルの構造・学習方式の調査およびPythonによる実装・動作検証。",tasks:["GPT-2およびNano GPTモデルの構造・学習方式を調査。","Python（PyTorch / NumPy / Pandas）によるAIモデル実装および動作検証。","学習環境やリソース制約下での検証および課題整理を実施。"],stack:["Python","PyTorch","NumPy","Pandas","Teams","Skype"]},{id:"07",category:"ops",badge:"サポートクエスト",period:"2023年6月 ～ 2024年9月",industry:"IT・教育 / 学内プロジェクト",title:"学内技術発表イベント ITサポート・運営PMO補佐",org:"マルワディ大学",os:"Windows",role:"テクニカルサポート / PMOアシスタント",summary:"学内技術発表イベントでの機材・ネットワークトラブル対応、各チームの進捗管理、および教員向け報告ドキュメント作成を担当。",tasks:["現場対応：プロジェクター等の映像機器・ネットワーク接続のサポート、本番時のトラブル対応・バックステージ確認。","課題解決・進捗管理：複数専攻チームのスケジュール調整、辞退・遅延時のリカバリープラン策定。","ナレッジ整理・報告：サイバーセキュリティ知識を活かしたテーマ選定支援、Officeツールを用いた定期レポーティング。"],stack:["Windows","PowerPoint","Excel","Word","トラブル対応","PMO補佐"]}]},loadoutSection:{tag:"03 // インベントリ・装備",title:"技術スタック・ツール",subtitle:"現在のスターターインベントリで扱える言語・フレームワーク・ツール一覧。",groups:[{title:"言語・マークアップ",tier:"EQUIPPED",items:["Python","JavaScript","HTML","CSS"]},{title:"スクレイピング・自動化",tier:"PRIMARY",items:["Scrapy","Playwright","Selenium","Puppeteer"]},{title:"Web・AIフレームワーク",tier:"GROWING",items:["React","Astro","Flask","Tailwind CSS","PyTorch","NumPy","Pandas","Twitter RoBERTa"]},{title:"DB・OS・コラボレーション",tier:"UTILITY",items:["MongoDB","Linux Mint","Windows 11","Git","GitHub","GitLab","Teams","Skype"]}]},certsSection:{tag:"04 // 所有資格・取得予定",title:"実績バッジ & 次の目標",unlockedTitle:"所有資格（7件）",upcomingTitle:"取得予定資格（2件）",unlocked:[{name:"NAT-TEST 1級（≒ JLPT N1）",issuer:"日本語能力",date:"2026年6月",rarity:"LEGENDARY"},{name:"AWS Cloud Technology Consultant",issuer:"AWS",date:"2026年2月",rarity:"EPIC"},{name:"Google Cybersecurity",issuer:"Google",date:"2026年2月",rarity:"EPIC"},{name:"Career Essentials in Software Development",issuer:"Microsoft and LinkedIn",date:"2023年7月",rarity:"RARE"},{name:"Python Programming",issuer:"HackerRank",date:"2023年7月",rarity:"RARE"},{name:"Problem Solving",issuer:"HackerRank",date:"2023年7月",rarity:"RARE"},{name:"Google Cloud Essentials",issuer:"Google",date:"2023年1月",rarity:"COMMON"}],upcoming:[{name:"ITパスポート",target:"取得予定: 2027年1月",status:"学習中",pct:45},{name:"EXIN Information Security Foundation",target:"取得予定: 2027年2月",status:"計画中",pct:20}]},originSection:{tag:"05 // 自己PR・マインドセット",title:"これからに向けて",blocks:[{heading:"実務を通じて身につけた開発の基礎力",body:"WebスクレイピングおよびAI関連開発を中心に、実務を通じて開発の基礎力を身につけてきました。Algomixでは、ECサイト・地図情報サイト・業界情報サイトを対象としたスクレイピング開発に携わり、試行錯誤を重ねながら安定した自動取得処理の実装方法を学びました。"},{heading:"チーム開発を通じた学び",body:"Inara Consultancy Servicesでは、Pythonを用いたWebスクレイピングや感情分析AIを活用したWebアプリケーション開発に携わりました。チーム内での相談や情報共有を大切にしながら、与えられた役割を確実に遂行することを意識していました。"},{heading:"今後に向けて（LV.01 → 次のステージへ）",body:"現在は自身の技術力をさらに高めるため、Web技術やクラウド分野について継続的に学習しています。まだ経験の浅い部分もありますが、一つ一つの業務に真摯に向き合い、周囲から学びながら着実に成長していきたいと考えています。"}],footerNote:"Dipen · 神奈川県横浜市磯子区 · React, Three.js, Tailwind CSSで制作",cta:"トップへ戻る"}}},pg={cyan:"from-cyan-500 to-sky-300",emerald:"from-emerald-500 to-teal-300",amber:"from-amber-500 to-yellow-300",coral:"from-[#ff4655] to-rose-300"},mg={LEGENDARY:"border-amber-400/50 bg-amber-500/15 text-amber-300",EPIC:"border-purple-400/50 bg-purple-500/15 text-purple-300",RARE:"border-cyan-400/50 bg-cyan-500/15 text-cyan-300",COMMON:"border-slate-500/50 bg-slate-500/15 text-slate-300"};function EE({icon:s}){const e="h-4 w-4 text-cyan-300";return s==="code"?I.jsx(qv,{className:e}):s==="cpu"?I.jsx($v,{className:e}):s==="puzzle"?I.jsx(i_,{className:e}):s==="crosshair"?I.jsx(Kv,{className:"h-4 w-4 text-[#ff6b77]"}):I.jsx(jv,{className:"h-4 w-4 text-amber-300"})}function wE(){const[s,e]=Pt.useState("en"),[n,r]=Pt.useState(!1),[a,c]=Pt.useState(!1),[u,d]=Pt.useState("clicks"),[h,m]=Pt.useState(0),_=Pt.useRef(null),g=ME[s],y=()=>e(M=>M==="en"?"jp":"en"),S=Pt.useCallback(M=>{d(M),c(!0),r(!0),m(0)},[]),E=Pt.useCallback(()=>{_.current&&clearTimeout(_.current),m(M=>{const x=M+1;return x>=5?(S("clicks"),0):x}),_.current=setTimeout(()=>m(0),2200)},[S]);return I.jsxs("div",{className:"relative min-h-screen overflow-x-clip bg-[#070b14] text-slate-100 bg-tactical-grid",children:[I.jsx(yE,{}),I.jsx("div",{className:"pointer-events-none fixed inset-0 hud-scanlines z-0 opacity-45"}),I.jsx("div",{className:"pointer-events-none fixed left-1/4 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"}),I.jsx("div",{className:"pointer-events-none fixed bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#ff4655]/8 blur-[120px]"}),I.jsxs("div",{className:"relative z-10",children:[I.jsx(d_,{t:g,lang:s,onToggleLang:y,overdrive:a,onSecretTap:E}),I.jsxs("section",{id:"spawn",className:"mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:pt-16",children:[I.jsxs("div",{className:"grid items-center gap-8 lg:grid-cols-12",children:[I.jsxs("div",{className:"lg:col-span-6",children:[I.jsxs("div",{className:"mb-4 inline-flex flex-wrap items-center gap-2",children:[I.jsxs("span",{className:"hud-cut-sm inline-flex items-center gap-2 border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-300",children:[I.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-400 animate-pulse"}),g.meta.status]}),I.jsx("span",{className:"font-mono text-[11px] tracking-widest text-slate-400",children:g.meta.sheetDate})]}),I.jsx("p",{className:"font-mono text-xs font-semibold tracking-[0.18em] text-cyan-400",children:g.hero.kicker}),I.jsxs("h1",{className:"mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl",children:[I.jsx("span",{className:"block text-xl font-medium text-slate-300 sm:text-2xl",children:g.hero.titleTop}),I.jsxs("span",{className:"mt-1 inline-flex items-center gap-4",children:[I.jsx("span",{className:"bg-gradient-to-r from-white via-cyan-200 to-sky-400 bg-clip-text text-transparent",children:g.hero.name}),I.jsx("button",{type:"button",onClick:E,className:`hud-cut-sm cursor-pointer border px-3 py-1 font-mono text-base font-bold tracking-wider transition-all active:scale-95 sm:text-xl ${a?"border-amber-400/70 bg-amber-500/20 text-amber-200 shadow-lg shadow-amber-500/25":"border-[#ff4655]/50 bg-[#ff4655]/15 text-[#ff6b77] hover:border-[#ff4655]/80"}`,children:a?"LV.99":g.hero.levelBadge})]})]}),h>=2&&!a&&I.jsxs("div",{className:"mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-amber-300/90",children:[Array.from({length:5}).map((M,x)=>I.jsx("span",{className:`h-1.5 w-3 rounded-[1px] transition-colors ${x<h?"bg-amber-400":"bg-slate-700"}`},x)),I.jsxs("span",{className:"ml-1",children:["SIGNAL ",h,"/5"]})]}),I.jsxs("div",{className:"mt-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-amber-300",children:[I.jsx(vg,{className:"h-3.5 w-3.5"}),I.jsx("span",{children:g.hero.rankTitle})]}),I.jsx("p",{className:"mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base",children:g.hero.tagline}),I.jsxs("div",{className:"hud-cut-sm hud-panel mt-6 max-w-md p-4",children:[I.jsxs("div",{className:"mb-1.5 flex items-center justify-between font-mono text-[11px]",children:[I.jsx("span",{className:"font-semibold tracking-widest text-cyan-300",children:g.hero.xpLabel}),I.jsx("span",{className:"text-slate-300",children:g.hero.xpValue})]}),I.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-sm bg-slate-800/90 p-0.5",children:I.jsx("div",{className:"xp-bar-fill h-full rounded-[1px] bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300",style:{width:"24%"}})}),I.jsx("p",{className:"mt-2 font-mono text-[10px] tracking-wide text-slate-400",children:g.hero.xpNote})]}),I.jsxs("div",{className:"mt-6 flex flex-wrap gap-3",children:[I.jsx("a",{href:"#quests",className:"hud-cut-sm inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110",children:g.hero.primaryCta}),I.jsx("a",{href:"#stats",className:"hud-cut-sm inline-flex items-center gap-2 border border-slate-600 bg-slate-900/70 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200",children:g.hero.secondaryCta})]})]}),I.jsx("div",{className:"lg:col-span-6",children:I.jsxs("div",{className:"hud-cut hud-panel hud-panel-glow overflow-hidden",children:[I.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800/80 px-4 py-2 font-mono text-[10px] tracking-widest text-slate-400",children:[I.jsxs("span",{className:"flex items-center gap-2",children:[I.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#ff4655]"}),I.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-amber-400"}),I.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-400"}),I.jsx("span",{className:"ml-1",children:"3D_VIEWPORT // STARTER_CORE.OBJ"})]}),I.jsx("span",{className:"text-cyan-400",children:"THREE.JS"})]}),I.jsx(vE,{dragHint:g.hero.dragHint,boostedMsg:g.hero.boostedMsg})]})})]}),I.jsx("div",{className:"mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",children:g.quickFacts.map(M=>I.jsxs("div",{className:"hud-cut-sm hud-panel p-3.5",children:[I.jsx("div",{className:"font-mono text-[10px] tracking-widest text-slate-400",children:M.label}),I.jsx("div",{className:"mt-1 text-xs font-semibold text-slate-100 sm:text-[13px]",children:M.value})]},M.label))})]}),I.jsxs("section",{id:"stats",className:"mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20",children:[I.jsx("p",{className:"font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400",children:g.statsSection.tag}),I.jsx("h2",{className:"mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl",children:g.statsSection.title}),I.jsx("p",{className:"mt-2 max-w-2xl text-sm text-slate-400 sm:text-base",children:g.statsSection.subtitle}),I.jsxs("div",{className:"mt-8 grid gap-6 lg:grid-cols-12",children:[I.jsxs("div",{className:"hud-cut hud-panel p-6 lg:col-span-7",children:[I.jsx("h3",{className:"mb-5 font-mono text-xs font-semibold tracking-[0.18em] text-slate-300",children:g.statsSection.attributesTitle}),I.jsx("div",{className:"space-y-5",children:g.statsSection.attributes.map(M=>I.jsxs("div",{children:[I.jsxs("div",{className:"mb-1.5 flex items-baseline justify-between gap-2",children:[I.jsx("span",{className:"text-sm font-semibold text-slate-100",children:M.name}),I.jsx("span",{className:"font-mono text-xs font-bold text-cyan-300",children:M.level})]}),I.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-sm bg-slate-800/90",children:I.jsx("div",{className:`h-full rounded-sm bg-gradient-to-r ${pg[M.color]||pg.cyan}`,style:{width:`${M.pct}%`}})}),I.jsx("p",{className:"mt-1 font-mono text-[11px] text-slate-400",children:M.note})]},M.name))})]}),I.jsxs("div",{className:"space-y-6 lg:col-span-5",children:[I.jsxs("div",{className:"hud-cut hud-panel p-6",children:[I.jsx("h3",{className:"mb-4 font-mono text-xs font-semibold tracking-[0.18em] text-slate-300",children:g.statsSection.hobbiesTitle}),I.jsx("div",{className:"flex flex-wrap gap-2",children:g.statsSection.hobbies.map(M=>I.jsxs("span",{className:"hud-cut-sm inline-flex items-center gap-2 border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200",children:[I.jsx(EE,{icon:M.icon}),M.name]},M.name))}),I.jsx("div",{className:"mt-4 overflow-hidden rounded-sm border border-slate-800/80 bg-slate-950/50",children:I.jsx(_E,{})})]}),I.jsxs("div",{className:"hud-cut hud-panel p-6",children:[I.jsxs("div",{className:"mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-amber-300",children:[I.jsx(Qv,{className:"h-4 w-4"}),g.statsSection.educationTitle]}),I.jsx("h4",{className:"text-lg font-bold text-white",children:g.statsSection.education.school}),I.jsx("p",{className:"text-sm text-cyan-300",children:g.statsSection.education.faculty}),I.jsx("p",{className:"mt-1 font-mono text-xs text-slate-400",children:g.statsSection.education.graduated}),I.jsx("p",{className:"mt-3 text-xs leading-relaxed text-slate-300",children:g.statsSection.education.note})]})]})]})]}),I.jsx(xE,{section:g.questsSection}),I.jsxs("section",{id:"loadout",className:"mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20",children:[I.jsx("p",{className:"font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400",children:g.loadoutSection.tag}),I.jsx("h2",{className:"mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl",children:g.loadoutSection.title}),I.jsx("p",{className:"mt-2 max-w-2xl text-sm text-slate-400 sm:text-base",children:g.loadoutSection.subtitle}),I.jsx("div",{className:"mt-8 grid gap-4 sm:grid-cols-2",children:g.loadoutSection.groups.map(M=>I.jsxs("div",{className:"hud-cut hud-panel p-5 sm:p-6",children:[I.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[I.jsxs("div",{className:"flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-white",children:[I.jsx(c_,{className:"h-4 w-4 text-cyan-400"}),M.title]}),I.jsx("span",{className:"rounded-sm border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-cyan-300",children:M.tier})]}),I.jsx("div",{className:"flex flex-wrap gap-2",children:M.items.map(x=>I.jsx("span",{className:"rounded-sm border border-slate-700/80 bg-slate-900/75 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200",children:x},x))})]},M.title))})]}),I.jsxs("section",{id:"certs",className:"mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20",children:[I.jsx("p",{className:"font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400",children:g.certsSection.tag}),I.jsx("h2",{className:"mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl",children:g.certsSection.title}),I.jsxs("div",{className:"mt-8 grid gap-6 lg:grid-cols-12",children:[I.jsxs("div",{className:"lg:col-span-8",children:[I.jsxs("div",{className:"mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-amber-300",children:[I.jsx(Wv,{className:"h-4 w-4"}),g.certsSection.unlockedTitle]}),I.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:g.certsSection.unlocked.map(M=>I.jsxs("div",{className:"hud-cut-sm hud-panel flex flex-col justify-between p-4 transition-colors hover:border-cyan-400/40",children:[I.jsxs("div",{children:[I.jsxs("div",{className:"mb-2 flex items-center justify-between gap-2",children:[I.jsx("span",{className:`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest ${mg[M.rarity]||mg.COMMON}`,children:M.rarity}),I.jsx("span",{className:"font-mono text-[11px] text-slate-400",children:M.date})]}),I.jsx("h3",{className:"text-sm font-bold text-white",children:M.name})]}),I.jsx("p",{className:"mt-2 font-mono text-[11px] text-slate-400",children:M.issuer})]},M.name))})]}),I.jsxs("div",{className:"lg:col-span-4",children:[I.jsxs("div",{className:"mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-cyan-300",children:[I.jsx(o_,{className:"h-4 w-4"}),g.certsSection.upcomingTitle]}),I.jsx("div",{className:"space-y-4",children:g.certsSection.upcoming.map(M=>I.jsxs("div",{className:"hud-cut hud-panel p-5",children:[I.jsxs("div",{className:"mb-2 flex items-center justify-between font-mono text-[10px]",children:[I.jsx("span",{className:"rounded-sm border border-[#ff4655]/40 bg-[#ff4655]/15 px-2 py-0.5 font-semibold tracking-widest text-[#ff8590]",children:M.status}),I.jsxs("span",{className:"text-slate-400",children:[M.pct,"%"]})]}),I.jsx("h3",{className:"text-sm font-bold text-white",children:M.name}),I.jsx("p",{className:"mt-1 font-mono text-[11px] text-slate-400",children:M.target}),I.jsx("div",{className:"mt-3 h-2 w-full overflow-hidden rounded-sm bg-slate-800",children:I.jsx("div",{className:"h-full rounded-sm bg-gradient-to-r from-[#ff4655] to-amber-400",style:{width:`${M.pct}%`}})})]},M.name))})]})]})]}),I.jsxs("section",{id:"origin",className:"mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20",children:[I.jsx("p",{className:"font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400",children:g.originSection.tag}),I.jsx("h2",{className:"mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl",children:g.originSection.title}),I.jsx("div",{className:"mt-8 grid gap-4 md:grid-cols-3",children:g.originSection.blocks.map((M,x)=>I.jsxs("div",{className:"hud-cut hud-panel p-6",children:[I.jsxs("div",{className:"mb-3 font-mono text-xs font-bold text-cyan-400",children:["LOG // 0",x+1]}),I.jsx("h3",{className:"mb-2 text-base font-bold text-white",children:M.heading}),I.jsx("p",{className:"text-sm leading-relaxed text-slate-300",children:M.body})]},M.heading))})]}),I.jsx("footer",{className:"border-t border-slate-800/80 bg-[#050810]/80 py-8",children:I.jsxs("div",{className:"mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6",children:[I.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400",children:[I.jsx(e_,{className:"h-3.5 w-3.5 text-cyan-400"}),I.jsx("span",{children:g.originSection.footerNote}),I.jsx("span",{className:"group relative ml-1 inline-flex cursor-help items-center rounded-sm border border-slate-800 px-1.5 py-0.5 text-[10px] text-slate-600 transition-colors hover:border-amber-400/40 hover:text-amber-300",title:s==="jp"?"ヒント: LV.01 を5連タップ / ↑↑↓↓←→←→BA / 「ace」と入力":'Hint: Click LV.01 ×5 / ↑↑↓↓←→←→BA / type "ace"',children:"?"})]}),I.jsxs("a",{href:"#spawn",className:"hud-cut-sm inline-flex items-center gap-1.5 border border-slate-700 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300",children:[I.jsx(Gv,{className:"h-3.5 w-3.5"}),g.originSection.cta]})]})})]}),I.jsx(SE,{lang:s,open:n,overdrive:a,triggerSource:u,onUnlock:S,onClose:()=>r(!1),onToggleOverdrive:c})]})}Bv.createRoot(document.getElementById("root")).render(I.jsx(Pt.StrictMode,{children:I.jsx(wE,{})}));
