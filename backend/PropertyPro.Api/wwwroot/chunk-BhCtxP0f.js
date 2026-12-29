import{$ as J,$n as jy,At as Pa,Bn as ee,Cr as qT,Ct as OE,D,Dr as rN,Er as rD,Et as On,Gn as h0,Gr as wa,Gt as S0,Hn as f0,In as dT,Ir as tv,Jn as iM,Jt as U,K as HH,Kt as T,L as FE,Lr as u8,M as E_,Mt as Py,Nn as cc,Nt as Q$1,On as bf,Or as s$,Pn as ci,Pr as td,Pt as Q0,Q as In$1,Qn as je$1,Qr as zy,Qt as V3,R as FH,Rn as eN,Rt as R$1,Sn as a$,T as CN,Tn as ai,U as Gy,Ur as vr,Vn as ev,Vt as Rh,Wt as Ry,Zn as jH,_ as Ay,_t as ND,b as B3,bn as _f,bt as Nr,cr as mo,d as $H,dt as LT,f as $e,fn as Yi,fr as o8,ft as Ly,h as Ae,ht as MS,in as Wd,it as K8,jr as se$1,kt as PE,lr as n8,m as AT,nr as kT,on as XT,or as lv,ot as KN,p as $y,pn as Yy,pr as oD,qr as xT,qt as Ty,rn as WH,rr as ka,sn as Xe$1,st as Ka,tn as Vy,tt as J3,u as $3,ut as L8,vn as Zt$1,vr as pe,vt as NE,w as C8,xt as O0,z as Fy,zt as RE}from"./main-LWPR6MEZ.js";function Q(...r){let e=[];for(let t=0;t<r.length;t++){let n=r[t];if(!n)continue;let o=typeof n;if(o===`string`||o===`number`)e.push(n);else if(o===`object`){let i=Array.isArray(n)?[Q(...n)]:Object.entries(n).map(([a,d])=>d?a:void 0);e=i.length?e.concat(i.filter(a=>!!a)):e}}return e.join(` `).trim()}var hn=Object.defineProperty;var Re=Object.getOwnPropertySymbols;var fn=Object.prototype.hasOwnProperty;var mn=Object.prototype.propertyIsEnumerable;var He=(r,e,t)=>e in r?hn(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Ve=(r,e)=>{for(var t in e||(e={}))fn.call(e,t)&&He(r,t,e[t]);if(Re)for(var t of Re(e))mn.call(e,t)&&He(r,t,e[t]);return r};function qe(...r){let e=[];for(let t=0;t<r.length;t++){let n=r[t];if(!n)continue;let o=typeof n;if(o===`string`||o===`number`)e.push(n);else if(o===`object`){let i=Array.isArray(n)?[qe(...n)]:Object.entries(n).map(([a,d])=>d?a:void 0);e=i.length?e.concat(i.filter(a=>!!a)):e}}return e.join(` `).trim()}function yn(r){return typeof r==`function`&&`call`in r&&`apply`in r}function vn({skipUndefined:r=!1},...e){return e?.reduce((t,n={})=>{for(let o in n){let i=n[o];if(!(r&&i===void 0))if(o===`style`)t.style=Ve(Ve({},t.style),n.style);else if(o===`class`||o===`className`)t[o]=qe(t[o],n[o]);else if(yn(i)){let a=t[o];t[o]=a?(...d)=>{a(...d),i(...d)}:i}else t[o]=i}return t},{})}function Zt(...r){return vn({skipUndefined:!1},...r)}var Rt={};function je(r=`pui_id_`){return Object.hasOwn(Rt,r)||(Rt[r]=0),Rt[r]++,`${r}${Rt[r]}`}var We=class ft extends oD{name=`common`;static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(ft)))(o||ft)}})();static ɵprov=R$1({token:ft,factory:ft.ɵfac,providedIn:`root`})};var R=new T(`PARENT_INSTANCE`);var $=class Jt{document=D(Q$1);platformId=D(vr);el=D(mo);injector=D(Xe$1);cd=D(E_);renderer=D(wa);config=D(KN);$parentInstance=D(R,{optional:!0,skipSelf:!0})??void 0;baseComponentStyle=D(We);baseStyle=D(oD);scopedStyleEl;parent=this.$params.parent;cn=Q;_themeScopedListener;themeChangeListenerMap=/* @__PURE__ */ new Map;dt=jH();unstyled=jH();pt=jH();ptOptions=jH();$attrSelector=je(`pc`);get $name(){return this.componentName||`UnknownComponent`}get $hostName(){let t=this.hostName;return ci(t)?t():t}get $el(){return this.el?.nativeElement}directivePT=je$1(void 0);directiveUnstyled=je$1(void 0);$unstyled=Q0(()=>this.unstyled()??this.directiveUnstyled()??this.config?.unstyled()??!1);$pt=Q0(()=>Ae(this.pt()||this.directivePT(),this.$params));get $globalPT(){return this._getPT(this.config?.pt(),void 0,t=>Ae(t,this.$params))}get $defaultPT(){return this._getPT(this.config?.pt(),void 0,t=>this._getOptionValue(t,this.$hostName||this.$name,this.$params)||Ae(t,this.$params))}_$styleCache;get $style(){return this._$styleCache||(this._$styleCache=U(U({theme:void 0,css:void 0,classes:void 0,inlineStyles:void 0},(this._getHostInstance(this)||{}).$style),this._componentStyle)),this._$styleCache}get $styleOptions(){return{nonce:this.config?.csp().nonce}}_$paramsCache;get $params(){if(!this._$paramsCache){let t=this._getHostInstance(this)||this.$parentInstance;this._$paramsCache={instance:this,parent:{instance:t}}}return this._$paramsCache}onInit(){}onChanges(t){}onDoCheck(){}onAfterContentInit(){}onAfterContentChecked(){}onAfterViewInit(){}onAfterViewChecked(){}onDestroy(){}constructor(){this._shareStylesWithShadowRoot(),ai(t=>{this.document&&!a$(this.platformId)&&(this.dt()?(this._loadScopedThemeStyles(this.dt()),this._themeScopedListener=()=>this._loadScopedThemeStyles(this.dt()),this._themeChangeListener(`_themeScopedListener`,this._themeScopedListener)):this._unloadScopedThemeStyles()),t(()=>{this._offThemeChangeListener(`_themeScopedListener`)})}),ai(t=>{this.document&&!a$(this.platformId)&&(this.$unstyled()||(this._loadCoreStyles(),this._themeChangeListener(`_loadCoreStyles`,this._loadCoreStyles))),t(()=>{this._offThemeChangeListener(`_loadCoreStyles`)})}),this._hook(`onBeforeInit`)}ngOnInit(){this._$paramsCache=void 0,this._$styleCache=void 0,this._loadCoreStyles(),this._loadStyles(),this.onInit(),this._hook(`onInit`)}ngOnChanges(t){this.onChanges(t),this._hook(`onChanges`,t)}ngDoCheck(){this.onDoCheck(),this._hook(`onDoCheck`)}ngAfterContentInit(){this.onAfterContentInit(),this._hook(`onAfterContentInit`)}ngAfterContentChecked(){this.onAfterContentChecked(),this._hook(`onAfterContentChecked`)}ngAfterViewInit(){this.$el?.setAttribute(this.$attrSelector,``),this.config?.verified()===!1&&ND(),this.onAfterViewInit(),this._hook(`onAfterViewInit`)}ngAfterViewChecked(){this.onAfterViewChecked(),this._hook(`onAfterViewChecked`)}ngOnDestroy(){this._removeThemeListeners(),this._unloadScopedThemeStyles(),this.onDestroy(),this._hook(`onDestroy`)}_mergeProps(t,...n){return RE(t)?t(...n):Zt(...n)}_getHostInstance(t){return t?this.$hostName?this.$name===this.$hostName?t:this._getHostInstance(t.$parentInstance):t.$parentInstance:void 0}_getPropValue(t){return this[t]||this._getHostInstance(this)?.[t]}_getOptionValue(t,n=``,o={}){return OE(t,n,o)}_hook(t,...n){if(this.$hostName||!this.pt()&&!this.directivePT()&&!this.config?.pt())return;let o=this._usePT(this._getPT(this.$pt(),this.$name),this._getOptionValue,`hooks.${t}`),i=this._useDefaultPT(this._getOptionValue,`hooks.${t}`);o?.(...n),i?.(...n)}_load(){K8.isStyleNameLoaded(`base`)||(this.baseStyle.loadBaseCSS(this.$styleOptions),this._loadGlobalStyles(),K8.setLoadedStyleName(`base`)),this._loadThemeStyles()}_loadStyles(){this._load(),this._themeChangeListener(`_load`,()=>this._load())}_shareStylesWithShadowRoot(){if(a$(this.platformId))return;let t=this.$el?.getRootNode?.();typeof ShadowRoot>`u`||!(t instanceof ShadowRoot)||D($e).onDestroy(D(rD).addShadowRoot(t))}_loadGlobalStyles(){let t=this._useGlobalPT(this._getOptionValue,`global.css`,this.$params);se$1(t)&&this.baseStyle.load(t,U({name:`global`},this.$styleOptions))}_loadCoreStyles(){!K8.isStyleNameLoaded(this.$style?.name)&&this.$style?.name&&(this.baseComponentStyle.loadCSS(this.$styleOptions),this.$style.loadCSS(this.$styleOptions),K8.setLoadedStyleName(this.$style.name))}_loadThemeStyles(){if(!(this.$unstyled()||this.config?.theme()===`none`)){if(!J.isStyleNameLoaded(`common`)){let{primitive:t,semantic:n,global:o,style:i}=this.$style?.getCommonTheme?.()||{};this.baseStyle.load(t?.css,U({name:`primitive-variables`,variables:!0},this.$styleOptions)),this.baseStyle.load(n?.css,U({name:`semantic-variables`,variables:!0},this.$styleOptions)),this.baseStyle.load(o?.css,U({name:`global-variables`,variables:!0},this.$styleOptions)),this.baseStyle.loadBaseStyle(U({name:`global-style`},this.$styleOptions),i),J.setLoadedStyleName(`common`)}if(!J.isStyleNameLoaded(this.$style?.name)&&this.$style?.name){let{css:t,style:n}=this.$style?.getComponentTheme?.()||{};this.$style?.load(t,U({name:`${this.$style?.name}-variables`,variables:!0},this.$styleOptions)),this.$style?.loadStyle(U({name:`${this.$style?.name}-style`},this.$styleOptions),n),J.setLoadedStyleName(this.$style?.name)}if(!J.isStyleNameLoaded(`layer-order`)){let t=this.$style?.getLayerOrderThemeCSS?.();this.baseStyle.load(t,U({name:`layer-order`,first:!0},this.$styleOptions)),J.setLoadedStyleName(`layer-order`)}}}_loadScopedThemeStyles(t){this.config?.theme()?.options?.cssVariables===!1&&this.$style?.name&&J.addScopedToken({[this.$style.name]:t})&&(J.deleteLoadedStyleName(this.$style.name),this._loadThemeStyles());let{css:n}=this.$style?.getPresetTheme?.(t,`[${this.$attrSelector}]`)||{},o=this.$style?.load(n,U({name:`${this.$attrSelector}-${this.$style?.name}`},this.$styleOptions));this.scopedStyleEl=o?.el}_unloadScopedThemeStyles(){this.baseStyle.useStyle.remove(`${this.$attrSelector}-${this.$style?.name}`)}_themeChangeListener(t,n=()=>{}){this._offThemeChangeListener(t),K8.clearLoadedStyleNames();let o=n.bind(this);this.themeChangeListenerMap.set(t,o),Zt$1.on(`theme:change`,o)}_removeThemeListeners(){this._offThemeChangeListener(`_themeScopedListener`),this._offThemeChangeListener(`_loadCoreStyles`),this._offThemeChangeListener(`_load`)}_offThemeChangeListener(t){this.themeChangeListenerMap.has(t)&&(Zt$1.off(`theme:change`,this.themeChangeListenerMap.get(t)),this.themeChangeListenerMap.delete(t))}_getPTValue(t={},n=``,o={},i=!0){let a=/./g.test(n)&&!!o[n.split(`.`)[0]],{mergeSections:d=!0,mergeProps:b=!1}=this._getPropValue(`ptOptions`)?.()||this.config?.ptOptions?.()||{},f=i?a?this._useGlobalPT(this._getPTClassValue,n,o):this._useDefaultPT(this._getPTClassValue,n,o):void 0,h=a?void 0:this._usePT(this._getPT(t,this.$hostName||this.$name),this._getPTClassValue,n,pe(U({},o),{global:f||{}})),c=this._getPTDatasets(n);return d||!d&&h?b?this._mergeProps(b,f,h,c):U(U(U({},f),h),c):U(U({},h),c)}_getPTDatasets(t=``){let n=`data-pc-`,o=t===`root`&&se$1(this.$pt()?.[`data-pc-section`]);return t!==`transition`&&pe(U({},t===`root`&&pe(U({[`${n}name`]:NE(o?this.$pt()?.[`data-pc-section`]:this.$name)},o&&{[`${n}extend`]:NE(this.$name)}),{[`${this.$attrSelector}`]:``})),{[`${n}section`]:NE(t.includes(`.`)?t.split(`.`).at(-1)??``:t)})}_getPTClassValue(t,n,o){let i=this._getOptionValue(t,n,o);return In$1(i)||rN(i)?{class:i}:i}_getPT(t,n=``,o){let i=(a,d=!1)=>{let b=o?o(a):a,f=NE(n),h=NE(this.$hostName||this.$name);return(d?f!==h?b?.[f]:void 0:b?.[f])??b};return t!=null&&Object.prototype.hasOwnProperty.call(t,`_usept`)?{_usept:t._usept,originalValue:i(t.originalValue),value:i(t.value)}:i(t,!0)}_usePT(t,n,o,i){let a=d=>n?.call(this,d,o,i);if(t!=null&&Object.prototype.hasOwnProperty.call(t,`_usept`)){let{mergeSections:d=!0,mergeProps:b=!1}=t._usept||this.config?.ptOptions()||{},f=a(t.originalValue),h=a(t.value);return f===void 0&&h===void 0?void 0:In$1(h)?h:In$1(f)?f:d||!d&&h?b?this._mergeProps(b,f,h):U(U({},f),h):h}return a(t)}_useGlobalPT(t,n,o){return this._usePT(this.$globalPT,t,n,o)}_useDefaultPT(t,n,o){return this._usePT(this.$defaultPT,t,n,o)}ptm(t=``,n={}){return this._getPTValue(this.$pt(),t,U(U({},this.$params),n))}ptms(t,n={}){return t.reduce((o,i)=>(o=Zt(o,this.ptm(i,n))||{},o),{})}ptmo(t={},n=``,o={}){return this._getPTValue(t,n,U({instance:this},o),!1)}cx(t,n={}){return this.$unstyled()?void 0:Q(this._getOptionValue(this.$style.classes,t,U(U({},this.$params),n)))}sx(t=``,n=!0,o={}){if(n){let i=this._getOptionValue(this.$style.inlineStyles,t,U(U({},this.$params),o));return U(U({},this._getOptionValue(this.baseComponentStyle.inlineStyles,t,U(U({},this.$params),o))),i)}}translate(t,n){let o=this.config.getTranslation(t);return n?o?.[n]:o}static ɵfac=function(n){return new(n||Jt)};static ɵdir=Ka({type:Jt,inputs:{dt:[1,`dt`],unstyled:[1,`unstyled`],pt:[1,`pt`],ptOptions:[1,`ptOptions`]},features:[O0([We,oD]),td]})};var Ue={innerhtml:ee.HTML,srcdoc:ee.HTML,href:ee.URL,src:ee.URL,action:ee.URL,formaction:ee.URL};var Sn=/* @__PURE__ */ new Set([`outerhtml`]);var C=class te{pBind=jH(void 0);_attrs=je$1(void 0);attrs=Q0(()=>this._attrs()||this.pBind());styles=Q0(()=>this.attrs()?.style);classes=Q0(()=>Q(this.attrs()?.class));listeners=[];el=D(mo);renderer=D(wa);sanitizer=D(eN);constructor(){ai(()=>{let t=this.attrs()||{},n=Object.fromEntries(Object.entries(t).filter(([o])=>o!==`style`&&o!==`class`));for(let[o,i]of Object.entries(n)){let a=o.toLowerCase();if(a.startsWith(`on`)){if(typeof i==`function`){let d=a.slice(2);if(!this.listeners.some(b=>b.eventName===d)){let b=this.renderer.listen(this.el.nativeElement,d,i);this.listeners.push({eventName:d,unlisten:b})}}}else if(i==null)this.renderer.removeAttribute(this.el.nativeElement,o);else{if(Sn.has(a))continue;if(Ue[a]!==void 0){let d=this.sanitizer.sanitize(Ue[a],i.toString())??``;this.renderer.setAttribute(this.el.nativeElement,o,d),o in this.el.nativeElement&&(this.el.nativeElement[o]=d)}else this.renderer.setAttribute(this.el.nativeElement,o,i.toString()),o in this.el.nativeElement&&(this.el.nativeElement[o]=i)}}})}ngOnDestroy(){this.clearListeners()}setAttrs(t){bf(this._attrs(),t)||this._attrs.set(t)}clearListeners(){this.listeners.forEach(({unlisten:t})=>t()),this.listeners=[]}static ɵfac=function(n){return new(n||te)};static ɵdir=Ka({type:te,selectors:[[``,`pBind`,``]],hostVars:4,hostBindings:function(n,o){n&2&&(f0(o.styles()),h0(o.classes()))},inputs:{pBind:[1,`pBind`]}})};var Kn=class ee{static ɵfac=function(n){return new(n||ee)};static ɵmod=Nr({type:ee});static ɵinj=On({})};var xn={root:`p-fluid`};var Ge=class yt extends oD{name=`fluid`;classes=xn;static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(yt)))(o||yt)}})();static ɵprov=R$1({token:yt,factory:yt.ɵfac})};var Xe=new T(`FLUID_INSTANCE`);var oe=class at extends ${componentName=`Fluid`;$pcFluid=D(Xe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});_componentStyle=D(Ge);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(at)))(o||at)}})();static ɵcmp=(function(){return Ty({type:at,selectors:[[`p-fluid`]],hostVars:2,hostBindings:function(o,i){o&2&&h0(i.cx(`root`))},features:[O0([Ge,{provide:Xe,useExisting:at},{provide:R,useExisting:at}]),dT([C]),Ay],ngContentSelectors:[`*`],decls:1,vars:0,template:function(o,i){o&1&&(Gy(),zy(0))},dependencies:[cc],encapsulation:2})})()};var Cn=`
    
    .p-ink {
        display: block;
        position: absolute;
        background: dt('ripple.background');
        border-radius: 100%;
        transform: scale(0);
        pointer-events: none;
    }

    .p-ink-active {
        animation: ripple 0.4s linear;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }


    /* For PrimeNG */
    .p-ripple {
        overflow: hidden;
        position: relative;
    }

    .p-ripple-disabled .p-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;var Bn={root:`p-ink`};var Ke=class vt extends oD{name=`ripple`;style=Cn;classes=Bn;static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(vt)))(o||vt)}})();static ɵprov=R$1({token:vt,factory:vt.ɵfac})};var Ht=class ie extends ${componentName=`Ripple`;_componentStyle=D(Ke);animationListener;mouseDownListener;timeout;constructor(){super(),ai(()=>{s$(this.platformId)&&(this.config.ripple()?(this.create(),this.mouseDownListener=this.renderer.listen(this.el.nativeElement,`mousedown`,this.onMouseDown.bind(this))):this.remove())})}onMouseDown(t){let n=this.getInk();if(!n||this.document.defaultView?.getComputedStyle(n,null).display===`none`)return;if(this.$unstyled()||FE(n,`p-ink-active`),n.setAttribute(`data-p-ink-active`,`false`),!J3(n)&&!o8(n)){let d=Math.max($3(this.el.nativeElement),CN(this.el.nativeElement));n.style.height=d+`px`,n.style.width=d+`px`}let o=n8(this.el.nativeElement),i=t.pageX-o.left+this.document.body.scrollTop-o8(n)/2,a=t.pageY-o.top+this.document.body.scrollLeft-J3(n)/2;this.renderer.setStyle(n,`top`,a+`px`),this.renderer.setStyle(n,`left`,i+`px`),this.$unstyled()||PE(n,`p-ink-active`),n.setAttribute(`data-p-ink-active`,`true`),this.timeout=setTimeout(()=>{let d=this.getInk();d&&(this.$unstyled()||FE(d,`p-ink-active`),d.setAttribute(`data-p-ink-active`,`false`))},401)}getInk(){let t=this.el.nativeElement.children;for(let n=0;n<t.length;n++)if(typeof t[n].className==`string`&&t[n].className.indexOf(`p-ink`)!==-1)return t[n];return null}resetInk(){let t=this.getInk();t&&(this.$unstyled()||FE(t,`p-ink-active`),t.setAttribute(`data-p-ink-active`,`false`))}onAnimationEnd(t){this.timeout&&clearTimeout(this.timeout),this.$unstyled()||FE(t.currentTarget,`p-ink-active`),t.currentTarget.setAttribute(`data-p-ink-active`,`false`)}create(){let t=this.renderer.createElement(`span`);this.renderer.addClass(t,`p-ink`),this.renderer.appendChild(this.el.nativeElement,t),this.renderer.setAttribute(t,`data-p-ink`,`true`),this.renderer.setAttribute(t,`data-p-ink-active`,`false`),this.renderer.setAttribute(t,`aria-hidden`,`true`),this.renderer.setAttribute(t,`role`,`presentation`),this.animationListener||(this.animationListener=this.renderer.listen(t,`animationend`,this.onAnimationEnd.bind(this)))}remove(){let t=this.getInk();t&&(this.mouseDownListener&&this.mouseDownListener(),this.animationListener&&this.animationListener(),this.mouseDownListener=null,this.animationListener=null,u8(t))}onDestroy(){this.config&&this.config.ripple()&&this.remove()}static ɵfac=function(n){return new(n||ie)};static ɵdir=Ka({type:ie,selectors:[[``,`pRipple`,``]],hostAttrs:[1,`p-ripple`],features:[O0([Ke]),Ay]})};var Ye=`
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: dt('button.font.size');
        font-weight: dt('button.label.font.weight');
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\xA0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;function Ze(r){if(!(r==null||r===``))return typeof r==`number`||/^\d+(\.\d+)?$/.test(r)?`${r}px`:`${r}`}var Je=(()=>{class r{_iconSignal=je$1(null);get _icon(){return this._iconSignal()}set _icon(t){this._iconSignal.set(t)}size=jH(void 0);color=jH(void 0);styleClass=jH(void 0);spin=jH(void 0);iconNodes=Q0(()=>this._iconSignal()?.nodes??[]);computedSize=Q0(()=>this.size()??20);computedClass=Q0(()=>{let t=this._iconSignal();return Q(`p-icon`,t?.name&&`p-icon-${t.name}`,this.spin()&&`p-icon-spin`,this.styleClass())});get hostWidth(){return this.computedSize()}get hostHeight(){return this.computedSize()}get hostViewBox(){return this._iconSignal()?.svg?.viewBox}get hostFill(){return this._iconSignal()?.svg?.fill}get hostXmlns(){return this._iconSignal()?.svg?.xmlns}hostAriaHidden=`true`;get hostClass(){return this.computedClass()}get hostColor(){return this.color()||null}get hostIconSize(){return Ze(this.size())??null}static ɵfac=function(n){return new(n||r)};static ɵdir=Ka({type:r,hostVars:12,hostBindings:function(n,o){n&2&&(Ly(`width`,o.hostWidth)(`height`,o.hostHeight)(`viewBox`,o.hostViewBox)(`fill`,o.hostFill)(`xmlns`,o.hostXmlns)(`aria-hidden`,o.hostAriaHidden),h0(o.hostClass),ev(`color`,o.hostColor)(`--%NS%px-icon-size`,o.hostIconSize))},inputs:{size:[1,`size`],color:[1,`color`],styleClass:[1,`styleClass`],spin:[1,`spin`]}})}return r})();var tn={name:`spinner`,meta:{tags:[`spinner`,`loading`,`process`,`wait`,`buffering`]},svg:{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,viewBox:`0 0 20 20`,fill:`none`},nodes:[[`path`,{d:`M1 10C1 5.02579 5.02579 1 10 1C12.3905 1 14.562 1.9393 16.1738 3.45312C16.4756 3.73669 16.4905 4.21178 16.207 4.51367C15.9235 4.81558 15.4484 4.83039 15.1465 4.54688C13.7983 3.2807 11.9895 2.5 10 2.5C5.85421 2.5 2.5 5.85421 2.5 10C2.5 14.1458 5.85421 17.5 10 17.5C14.1458 17.5 17.5 14.1458 17.5 10C17.5 9.58579 17.8358 9.25 18.25 9.25C18.6642 9.25 19 9.58579 19 10C19 14.9742 14.9742 19 10 19C5.02579 19 1 14.9742 1 10Z`,fill:`currentColor`,key:`p4wko0`}]]};var en=(()=>{class r extends Je{constructor(){super(),this._icon=tn}static ɵfac=function(n){return new(n||r)};static ɵcmp=(function(){let t=(c,v)=>v[1].key||c;function n(c,v){if(c&1&&(Rh(),jy(0,`path`)),c&2){let s=qT().$implicit;Ly(`d`,s[1].d)(`fill`,s[1].fill)(`fill-opacity`,s[1].fillOpacity)(`fill-rule`,s[1].fillRule)(`clip-rule`,s[1].clipRule)(`stroke`,s[1].stroke)(`stroke-width`,s[1].strokeWidth)(`stroke-opacity`,s[1].strokeOpacity)(`opacity`,s[1].opacity)}}function o(c,v){if(c&1&&(Rh(),jy(0,`circle`)),c&2){let s=qT().$implicit;Ly(`cx`,s[1].cx)(`cy`,s[1].cy)(`r`,s[1].r)(`fill`,s[1].fill)(`fill-opacity`,s[1].fillOpacity)(`opacity`,s[1].opacity)}}function i(c,v){if(c&1&&(Rh(),jy(0,`rect`)),c&2){let s=qT().$implicit;Ly(`x`,s[1].x)(`y`,s[1].y)(`width`,s[1].width)(`height`,s[1].height)(`rx`,s[1].rx)(`ry`,s[1].ry)(`fill`,s[1].fill)(`fill-opacity`,s[1].fillOpacity)(`opacity`,s[1].opacity)}}function a(c,v){if(c&1&&(Rh(),jy(0,`line`)),c&2){let s=qT().$implicit;Ly(`x1`,s[1].x1)(`y1`,s[1].y1)(`x2`,s[1].x2)(`y2`,s[1].y2)(`stroke`,s[1].stroke)(`stroke-opacity`,s[1].strokeOpacity)(`opacity`,s[1].opacity)}}function d(c,v){if(c&1&&(Rh(),jy(0,`polyline`)),c&2){let s=qT().$implicit;Ly(`points`,s[1].points)(`fill`,s[1].fill)(`fill-opacity`,s[1].fillOpacity)(`opacity`,s[1].opacity)}}function b(c,v){if(c&1&&(Rh(),jy(0,`polygon`)),c&2){let s=qT().$implicit;Ly(`points`,s[1].points)(`fill`,s[1].fill)(`fill-opacity`,s[1].fillOpacity)(`opacity`,s[1].opacity)}}function f(c,v){if(c&1&&(Rh(),jy(0,`ellipse`)),c&2){let s=qT().$implicit;Ly(`cx`,s[1].cx)(`cy`,s[1].cy)(`rx`,s[1].rx)(`ry`,s[1].ry)(`fill`,s[1].fill)(`fill-opacity`,s[1].fillOpacity)(`opacity`,s[1].opacity)}}function h(c,v){if(c&1&&AT(0,n,1,9,`:svg:path`)(1,o,1,6,`:svg:circle`)(2,i,1,9,`:svg:rect`)(3,a,1,7,`:svg:line`)(4,d,1,4,`:svg:polyline`)(5,b,1,4,`:svg:polygon`)(6,f,1,7,`:svg:ellipse`),c&2){let s,_=v.$implicit;xT((s=_[0])===`path`?0:s===`circle`?1:s===`rect`?2:s===`line`?3:s===`polyline`?4:s===`polygon`?5:s===`ellipse`?6:-1)}}return Ty({type:r,selectors:[[`svg`,`data-p-icon`,`spinner`]],features:[Ay],decls:2,vars:0,template:function(v,s){v&1&&kT(0,h,7,1,null,null,t),v&2&&LT(s.iconNodes())},encapsulation:2,changeDetection:1})})()}return r})();var se=class re{static zindex=1e3;static calculatedScrollbarWidth=null;static calculatedScrollbarHeight=null;static browser;static addClass(e,t){e&&t&&(e.classList?e.classList.add(t):e.className+=` `+t)}static addMultipleClasses(e,t){if(e&&t)if(e.classList){let n=t.trim().split(` `);for(let o=0;o<n.length;o++)e.classList.add(n[o])}else{let n=t.split(` `);for(let o=0;o<n.length;o++)e.className+=` `+n[o]}}static removeClass(e,t){e&&t&&(e.classList?e.classList.remove(t):e.className=e.className.replace(new RegExp(`(^|\\b)`+t.split(` `).join(`|`)+`(\\b|$)`,`gi`),` `))}static removeMultipleClasses(e,t){e&&t&&[t].flat().filter(Boolean).forEach(n=>n.split(` `).forEach(o=>this.removeClass(e,o)))}static hasClass(e,t){return e&&t?e.classList?e.classList.contains(t):new RegExp(`(^| )`+t+`( |$)`,`gi`).test(e.className):!1}static siblings(e){return Array.prototype.filter.call(e.parentNode.children,function(t){return t!==e})}static find(e,t){return Array.from(e.querySelectorAll(t))}static findSingle(e,t){return this.isElement(e)?e.querySelector(t):null}static index(e){let t=e.parentNode.childNodes,n=0;for(let o=0;o<t.length;o++){if(t[o]==e)return n;t[o].nodeType==1&&n++}return-1}static indexWithinGroup(e,t){let n=e.parentNode?e.parentNode.childNodes:[],o=0;for(let i=0;i<n.length;i++){if(n[i]==e)return o;n[i].attributes&&n[i].attributes[t]&&n[i].nodeType==1&&o++}return-1}static appendOverlay(e,t,n=`self`){n!==`self`&&e&&t&&this.appendChild(e,t)}static alignOverlay(e,t,n=`self`,o=!0){e&&t&&(o&&(e.style.minWidth=`${re.getOuterWidth(t)}px`),n===`self`?this.relativePosition(e,t):this.absolutePosition(e,t))}static relativePosition(e,t,n=!0){let o=H=>{if(H)return getComputedStyle(H).getPropertyValue(`position`)===`relative`?H:o(H.parentElement)},i=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:this.getHiddenElementDimensions(e),a=t.offsetHeight,d=t.getBoundingClientRect(),b=this.getWindowScrollTop(),f=this.getWindowScrollLeft(),h=this.getViewport(),c=o(e)?.getBoundingClientRect()||{top:-1*b,left:-1*f},v,s,_=`top`;d.top+a+i.height>h.height?(v=d.top-c.top-i.height,_=`bottom`,d.top+v<0&&(v=-1*d.top)):(v=a+d.top-c.top,_=`top`);let tt=d.left+i.width-h.width,et=d.left-c.left;if(i.width>h.width?s=(d.left-c.left)*-1:tt>0?s=et-tt:s=d.left-c.left,e.style.top=v+`px`,e.style.left=s+`px`,e.style.transformOrigin=_,n){let H=_f(/-anchor-gutter$/)?.value;e.style.marginTop=_===`bottom`?`calc(${H??`2px`} * -1)`:H??``}}static absolutePosition(e,t,n=!0){let o=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:this.getHiddenElementDimensions(e),i=o.height,a=o.width,d=t.offsetHeight,b=t.offsetWidth,f=t.getBoundingClientRect(),h=this.getWindowScrollTop(),c=this.getWindowScrollLeft(),v=this.getViewport(),s,_;f.top+d+i>v.height?(s=f.top+h-i,e.style.transformOrigin=`bottom`,s<0&&(s=h)):(s=d+f.top+h,e.style.transformOrigin=`top`),f.left+a>v.width?_=Math.max(0,f.left+c+b-a):_=f.left+c,e.style.top=s+`px`,e.style.left=_+`px`,n&&(e.style.marginTop=origin===`bottom`?`calc(var(--p-anchor-gutter) * -1)`:`calc(var(--p-anchor-gutter))`)}static getParents(e,t=[]){let n=e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode;return n==null?t:this.getParents(n,t.concat([n]))}static getScrollableParents(e){let t=[];if(e){let n=this.getParents(e),o=/(auto|scroll)/,i=a=>{let d=window.getComputedStyle(a,null);return o.test(d.getPropertyValue(`overflow`))||o.test(d.getPropertyValue(`overflowX`))||o.test(d.getPropertyValue(`overflowY`))};for(let a of n){let d=a.nodeType===1&&a.dataset.scrollselectors;if(d){let b=d.split(`,`);for(let f of b){let h=this.findSingle(a,f);h&&i(h)&&t.push(h)}}a.nodeType!==9&&i(a)&&t.push(a)}}return t}static getHiddenElementOuterHeight(e){e.style.visibility=`hidden`,e.style.display=`block`;let t=e.offsetHeight;return e.style.display=`none`,e.style.visibility=`visible`,t}static getHiddenElementOuterWidth(e){e.style.visibility=`hidden`,e.style.display=`block`;let t=e.offsetWidth;return e.style.display=`none`,e.style.visibility=`visible`,t}static getHiddenElementDimensions(e){let t={};return e.style.visibility=`hidden`,e.style.display=`block`,t.width=e.offsetWidth,t.height=e.offsetHeight,e.style.display=`none`,e.style.visibility=`visible`,t}static scrollInView(e,t){let n=getComputedStyle(e).getPropertyValue(`borderTopWidth`),o=n?parseFloat(n):0,i=getComputedStyle(e).getPropertyValue(`paddingTop`),a=i?parseFloat(i):0,d=e.getBoundingClientRect(),b=t.getBoundingClientRect().top+document.body.scrollTop-(d.top+document.body.scrollTop)-o-a,f=e.scrollTop,h=e.clientHeight,c=this.getOuterHeight(t);b<0?e.scrollTop=f+b:b+c>h&&(e.scrollTop=f+b-h+c)}static fadeIn(e,t){e.style.opacity=0;let n=+/* @__PURE__ */ new Date,o=0,i=function(){o=+e.style.opacity.replace(`,`,`.`)+((/* @__PURE__ */ new Date()).getTime()-n)/t,e.style.opacity=o,n=+/* @__PURE__ */ new Date,+o<1&&(window.requestAnimationFrame?window.requestAnimationFrame(i):setTimeout(i,16))};i()}static fadeOut(e,t){let n=1,o=50,i=o/t,a=setInterval(()=>{n=n-i,n<=0&&(n=0,clearInterval(a)),e.style.opacity=n},o)}static getWindowScrollTop(){let e=document.documentElement;return(window.pageYOffset||e.scrollTop)-(e.clientTop||0)}static getWindowScrollLeft(){let e=document.documentElement;return(window.pageXOffset||e.scrollLeft)-(e.clientLeft||0)}static matches(e,t){let n=Element.prototype;return(n.matches||n.webkitMatchesSelector||n.mozMatchesSelector||n.msMatchesSelector||function(o){return[].indexOf.call(document.querySelectorAll(o),this)!==-1}).call(e,t)}static getOuterWidth(e,t){let n=e.offsetWidth;if(t){let o=getComputedStyle(e);n+=parseFloat(o.marginLeft)+parseFloat(o.marginRight)}return n}static getHorizontalPadding(e){let t=getComputedStyle(e);return parseFloat(t.paddingLeft)+parseFloat(t.paddingRight)}static getHorizontalMargin(e){let t=getComputedStyle(e);return parseFloat(t.marginLeft)+parseFloat(t.marginRight)}static innerWidth(e){let t=e.offsetWidth,n=getComputedStyle(e);return t+=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight),t}static width(e){let t=e.offsetWidth,n=getComputedStyle(e);return t-=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight),t}static getInnerHeight(e){let t=e.offsetHeight,n=getComputedStyle(e);return t+=parseFloat(n.paddingTop)+parseFloat(n.paddingBottom),t}static getOuterHeight(e,t){let n=e.offsetHeight;if(t){let o=getComputedStyle(e);n+=parseFloat(o.marginTop)+parseFloat(o.marginBottom)}return n}static getHeight(e){let t=e.offsetHeight,n=getComputedStyle(e);return t-=parseFloat(n.paddingTop)+parseFloat(n.paddingBottom)+parseFloat(n.borderTopWidth)+parseFloat(n.borderBottomWidth),t}static getWidth(e){let t=e.offsetWidth,n=getComputedStyle(e);return t-=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight)+parseFloat(n.borderLeftWidth)+parseFloat(n.borderRightWidth),t}static getViewport(){let e=window,t=document,n=t.documentElement,o=t.getElementsByTagName(`body`)[0];return{width:e.innerWidth||n.clientWidth||o.clientWidth,height:e.innerHeight||n.clientHeight||o.clientHeight}}static getOffset(e){let t=e.getBoundingClientRect();return{top:t.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:t.left+(window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0)}}static replaceElementWith(e,t){let n=e.parentNode;if(!n)throw`Can't replace element`;return n.replaceChild(t,e)}static getUserAgent(){if(navigator&&this.isClient())return navigator.userAgent}static isIE(){let e=window.navigator.userAgent;return e.indexOf(`MSIE `)>0||e.indexOf(`Trident/`)>0||e.indexOf(`Edge/`)>0}static isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream}static isAndroid(){return/(android)/i.test(navigator.userAgent)}static isTouchDevice(){return`ontouchstart`in window||navigator.maxTouchPoints>0}static appendChild(e,t){if(this.isElement(t))t.appendChild(e);else if(t&&t.el&&t.el.nativeElement)t.el.nativeElement.appendChild(e);else throw`Cannot append `+t+` to `+e}static removeChild(e,t){if(this.isElement(t))t.removeChild(e);else if(t.el&&t.el.nativeElement)t.el.nativeElement.removeChild(e);else throw`Cannot remove `+e+` from `+t}static removeElement(e){`remove`in Element.prototype?e.remove():e.parentNode?.removeChild(e)}static isElement(e){return typeof HTMLElement==`object`?e instanceof HTMLElement:e&&typeof e==`object`&&e!==null&&e.nodeType===1&&typeof e.nodeName==`string`}static calculateScrollbarWidth(e){if(e){let t=getComputedStyle(e);return e.offsetWidth-e.clientWidth-parseFloat(t.borderLeftWidth)-parseFloat(t.borderRightWidth)}else{if(this.calculatedScrollbarWidth!==null)return this.calculatedScrollbarWidth;let t=document.createElement(`div`);t.className=`p-scrollbar-measure`,document.body.appendChild(t);let n=t.offsetWidth-t.clientWidth;return document.body.removeChild(t),this.calculatedScrollbarWidth=n,n}}static calculateScrollbarHeight(){if(this.calculatedScrollbarHeight!==null)return this.calculatedScrollbarHeight;let e=document.createElement(`div`);e.className=`p-scrollbar-measure`,document.body.appendChild(e);let t=e.offsetHeight-e.clientHeight;return document.body.removeChild(e),this.calculatedScrollbarWidth=t,t}static invokeElementMethod(e,t,n){e[t].apply(e,n)}static clearSelection(){if(window.getSelection&&window.getSelection())window.getSelection()?.empty?window.getSelection()?.empty():window.getSelection()?.removeAllRanges&&(window.getSelection()?.rangeCount||0)>0&&(window.getSelection()?.getRangeAt(0)?.getClientRects()?.length||0)>0&&window.getSelection()?.removeAllRanges();else if(document.selection&&document.selection.empty)try{document.selection.empty()}catch{}}static getBrowser(){if(!this.browser){let e=this.resolveUserAgent();this.browser={},e.browser&&(this.browser[e.browser]=!0,this.browser.version=e.version),this.browser.chrome?this.browser.webkit=!0:this.browser.webkit&&(this.browser.safari=!0)}return this.browser}static resolveUserAgent(){let e=navigator.userAgent.toLowerCase(),t=/(chrome)[ /]([\w.]+)/.exec(e)||/(webkit)[ /]([\w.]+)/.exec(e)||/(opera)(?:.*version|)[ /]([\w.]+)/.exec(e)||/(msie) ([\w.]+)/.exec(e)||e.indexOf(`compatible`)<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(e)||[];return{browser:t[1]||``,version:t[2]||`0`}}static isInteger(e){return Number.isInteger?Number.isInteger(e):typeof e==`number`&&isFinite(e)&&Math.floor(e)===e}static isHidden(e){return!e||e.offsetParent===null}static isVisible(e){return e&&e.offsetParent!=null}static isExist(e){return e!==null&&typeof e<`u`&&e.nodeName&&e.parentNode}static focus(e,t){e&&document.activeElement!==e&&e.focus(t)}static getFocusableSelectorString(e=``){return`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e}`}static getFocusableElements(e,t=``){let n=this.find(e,this.getFocusableSelectorString(t)),o=[];for(let i of n){let a=getComputedStyle(i);this.isVisible(i)&&a.display!=`none`&&a.visibility!=`hidden`&&o.push(i)}return o}static getFocusableElement(e,t=``){let n=this.findSingle(e,this.getFocusableSelectorString(t));if(n){let o=getComputedStyle(n);if(this.isVisible(n)&&o.display!=`none`&&o.visibility!=`hidden`)return n}return null}static getFirstFocusableElement(e,t=``){let n=this.getFocusableElements(e,t);return n.length>0?n[0]:null}static getLastFocusableElement(e,t){let n=this.getFocusableElements(e,t);return n.length>0?n[n.length-1]:null}static getNextFocusableElement(e,t=!1){let n=re.getFocusableElements(e),o=0;if(n&&n.length>0){let i=n.indexOf(n[0].ownerDocument.activeElement);t?i==-1||i===0?o=n.length-1:o=i-1:i!=-1&&i!==n.length-1&&(o=i+1)}return n[o]}static generateZIndex(){return this.zindex=this.zindex||999,++this.zindex}static getSelection(){return window.getSelection?window.getSelection()?.toString():document.getSelection?document.getSelection()?.toString():document.selection?document.selection.createRange().text:null}static getTargetElement(e,t){if(!e)return null;switch(e){case`document`:return document;case`window`:return window;case`@next`:return t?.nextElementSibling;case`@prev`:return t?.previousElementSibling;case`@parent`:return t?.parentElement;case`@grandparent`:return t?.parentElement?.parentElement;default:{let n=typeof e;if(n===`string`)return document.querySelector(e);if(n===`object`&&Object.prototype.hasOwnProperty.call(e,`nativeElement`))return this.isExist(e.nativeElement)?e.nativeElement:void 0;let i=(a=>!!(a&&a.constructor&&a.call&&a.apply))(e)?e():e;return i&&i.nodeType===9||this.isExist(i)?i:null}}}static isClient(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}static getAttribute(e,t){if(e){let n=e.getAttribute(t);return isNaN(n)?n===`true`||n===`false`?n===`true`:n:+n}}static calculateBodyScrollbarWidth(){return window.innerWidth-document.documentElement.offsetWidth}static blockBodyScroll(e=`p-overflow-hidden`){document.body.style.setProperty(`--px-scrollbar-width`,this.calculateBodyScrollbarWidth()+`px`),this.addClass(document.body,e)}static unblockBodyScroll(e=`p-overflow-hidden`){document.body.style.removeProperty(`--px-scrollbar-width`),this.removeClass(document.body,e)}static createElement(e,t={},...n){if(e){let o=document.createElement(e);return this.setAttributes(o,t),o.append(...n),o}}static setAttribute(e,t=``,n){this.isElement(e)&&n!==null&&n!==void 0&&e.setAttribute(t,n)}static setAttributes(e,t={}){if(this.isElement(e)){let n=(o,i)=>{let a=e?.$attrs?.[o]?[e?.$attrs?.[o]]:[];return[i].flat().reduce((d,b)=>{if(b!=null){let f=typeof b;if(f===`string`||f===`number`)d.push(b);else if(f===`object`){let h=Array.isArray(b)?n(o,b):Object.entries(b).map(([c,v])=>o===`style`&&(v||v===0)?`${c.replace(/([a-z])([A-Z])/g,`$1-$2`).toLowerCase()}:${v}`:v?c:void 0);d=h.length?d.concat(h.filter(c=>!!c)):d}}return d},a)};Object.entries(t).forEach(([o,i])=>{if(i!=null){let a=o.match(/^on(.+)/);a?e.addEventListener(a[1].toLowerCase(),i):o===`pBind`?this.setAttributes(e,i):(i=o===`class`?[...new Set(n(`class`,i))].join(` `).trim():o===`style`?n(`style`,i).join(`;`).trim():i,(e.$attrs=e.$attrs||{})&&(e.$attrs[o]=i),e.setAttribute(o,i))}})}}static isFocusableElement(e,t=``){return this.isElement(e)?e.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t}`):!1}};function Oo(){B3({variableName:L8(`scrollbar.width`).name})}function Ao(){V3({variableName:L8(`scrollbar.width`).name})}var Lo=class{element;listener;scrollableParents;constructor(r,e=()=>{}){this.element=r,this.listener=e}bindScrollListener(){this.scrollableParents=se.getScrollableParents(this.element);for(let r=0;r<this.scrollableParents.length;r++)this.scrollableParents[r].addEventListener(`scroll`,this.listener)}unbindScrollListener(){if(this.scrollableParents)for(let r=0;r<this.scrollableParents.length;r++)this.scrollableParents[r].removeEventListener(`scroll`,this.listener)}destroy(){this.unbindScrollListener(),this.element=null,this.listener=null,this.scrollableParents=null}};var nn=class Vt extends ${autofocus=jH(!1,{alias:`pAutoFocus`,transform:$H});focused=!1;host=D(mo);onAfterContentChecked(){this.autofocus()===!1?this.host.nativeElement.removeAttribute(`autofocus`):this.host.nativeElement.setAttribute(`autofocus`,!0),this.focused||this.autoFocus()}onAfterViewChecked(){this.focused||this.autoFocus()}autoFocus(){s$(this.platformId)&&this.autofocus()&&setTimeout(()=>{let t=se.getFocusableElements(this.host?.nativeElement);t.length===0&&this.host.nativeElement.focus(),t.length>0&&t[0].focus(),this.focused=!0})}static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(Vt)))(o||Vt)}})();static ɵdir=Ka({type:Vt,selectors:[[``,`pAutoFocus`,``]],inputs:{autofocus:[1,`pAutoFocus`,`autofocus`]},features:[Ay]})};var In=`
    
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }

`;var Nn={root:({instance:r})=>{let e=r.value(),t=r.size(),n=r.badgeSize(),o=r.severity();return[`p-badge p-component`,{"p-badge-circle":se$1(e)&&String(e).length===1,"p-badge-dot":Yi(e),"p-badge-sm":t===`small`||n===`small`,"p-badge-lg":t===`large`||n===`large`,"p-badge-xl":t===`xlarge`||n===`xlarge`,"p-badge-info":o===`info`,"p-badge-success":o===`success`,"p-badge-warn":o===`warn`,"p-badge-danger":o===`danger`,"p-badge-secondary":o===`secondary`,"p-badge-contrast":o===`contrast`}]}};var rn=class St extends oD{name=`badge`;style=In;classes=Nn;static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(St)))(o||St)}})();static ɵprov=R$1({token:St,factory:St.ɵfac})};var sn=new T(`BADGE_INSTANCE`);var le=class lt extends ${componentName=`Badge`;$pcBadge=D(sn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});badgeSize=jH();size=jH();severity=jH();value=jH();badgeDisabled=jH(!1,{transform:$H});_componentStyle=D(rn);displayStyle=Q0(()=>this.badgeDisabled()?`none`:null);dataP=Q0(()=>{let t=this.value(),n=this.severity(),o=this.size();return this.cn({circle:t!=null&&String(t).length===1,empty:t==null,disabled:this.badgeDisabled(),[n]:n,[o]:o})});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(lt)))(o||lt)}})();static ɵcmp=Ty({type:lt,selectors:[[`p-badge`]],hostVars:5,hostBindings:function(n,o){n&2&&(Ly(`data-p`,o.dataP()),h0(o.cx(`root`)),ev(`display`,o.displayStyle()))},inputs:{badgeSize:[1,`badgeSize`],size:[1,`size`],severity:[1,`severity`],value:[1,`value`],badgeDisabled:[1,`badgeDisabled`]},features:[O0([rn,{provide:sn,useExisting:lt},{provide:R,useExisting:lt}]),dT([C]),Ay],decls:1,vars:1,template:function(n,o){n&1&&S0(0),n&2&&lv(o.value())},dependencies:[C8],encapsulation:2})};var an=class ae{static ɵfac=function(n){return new(n||ae)};static ɵmod=Nr({type:ae});static ɵinj=On({imports:[le,C8,C8]})};var _n={root:({instance:r})=>{let e=r.hasIcon(),t=r.label(),n=r.buttonProps(),o=r.loading(),i=r.link(),a=r.severity(),d=r.raised(),b=r.rounded(),f=r.text(),h=r.variant(),c=r.outlined(),v=r.size(),s=r.plain(),_=r.badge(),tt=r.hasFluid(),et=r.iconPos();return[`p-button p-component`,{"p-button-icon-only":e&&!t&&!n?.label&&!_,"p-button-vertical":(et===`top`||et===`bottom`)&&t,"p-button-loading":o||n?.loading,"p-button-link":i||n?.link,[`p-button-${a||n?.severity}`]:a||n?.severity,"p-button-raised":d||n?.raised,"p-button-rounded":b||n?.rounded,"p-button-text":f||h===`text`||n?.text||n?.variant===`text`,"p-button-outlined":c||h===`outlined`||n?.outlined||n?.variant===`outlined`,"p-button-sm":v===`small`||n?.size===`small`,"p-button-lg":v===`large`||n?.size===`large`,"p-button-plain":s||n?.plain,"p-button-fluid":tt}]},loadingIcon:`p-button-loading-icon`,icon:({instance:r})=>{let e=r.iconPos(),t=r.buttonProps(),n=r.label(),o=r.icon();return[`p-button-icon`,{[`p-button-icon-${e||t?.iconPos}`]:n||t?.label,"p-button-icon-left":(e===`left`||t?.iconPos===`left`)&&n||t?.label,"p-button-icon-right":(e===`right`||t?.iconPos===`right`)&&n||t?.label,"p-button-icon-top":(e===`top`||t?.iconPos===`top`)&&n||t?.label,"p-button-icon-bottom":(e===`bottom`||t?.iconPos===`bottom`)&&n||t?.label},o,t?.icon]},spinnerIcon:({instance:r})=>Object.entries(r.cx(`icon`)).filter(([,e])=>!!e).reduce((e,[t])=>e+` ${t}`,`p-button-loading-icon`),label:`p-button-label`};var ut=class xt extends oD{name=`button`;style=Ye;classes=_n;static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(xt)))(o||xt)}})();static ɵprov=R$1({token:xt,factory:xt.ɵfac})};var ln=new T(`BUTTON_INSTANCE`);var Dn=class dt extends ${componentName=`Button`;hostName=jH(``);$pcButton=D(ln,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});_componentStyle=D(ut);type=jH(`button`);badge=jH();disabled=jH(!1,{transform:$H});raised=jH(!1,{transform:$H});rounded=jH(!1,{transform:$H});text=jH(!1,{transform:$H});plain=jH(!1,{transform:$H});outlined=jH(!1,{transform:$H});link=jH(!1,{transform:$H});tabindex=jH(0,{transform:WH});size=jH();variant=jH();style=jH();styleClass=jH();badgeSeverity=jH(`secondary`);ariaLabel=jH();autofocus=jH(!1,{transform:$H});iconPos=jH(`left`);icon=jH();label=jH();loading=jH(!1,{transform:$H});loadingIcon=jH();severity=jH();buttonProps=jH();fluid=jH(void 0,{transform:$H});iconOnly=jH(!1,{transform:$H});onClick=FH();onFocus=FH();onBlur=FH();contentTemplate=HH(`content`,{descendants:!1});loadingIconTemplate=HH(`loadingicon`,{descendants:!1});iconTemplate=HH(`icon`,{descendants:!1});pcFluid=D(oe,{optional:!0,host:!0,skipSelf:!0});hasFluid=Q0(()=>this.fluid()??!!this.pcFluid);$type=Q0(()=>this.type()||this.buttonProps()?.type);$ariaLabel=Q0(()=>this.ariaLabel()||this.buttonProps()?.ariaLabel);mergedStyle=Q0(()=>this.style()||this.buttonProps()?.style);$disabled=Q0(()=>this.disabled()||this.loading()||this.buttonProps()?.disabled);$severity=Q0(()=>this.severity()||this.buttonProps()?.severity);$tabindex=Q0(()=>this.tabindex()||this.buttonProps()?.tabindex);$autofocus=Q0(()=>this.autofocus()||this.buttonProps()?.autofocus);$loading=Q0(()=>this.loading()||this.buttonProps()?.loading);$icon=Q0(()=>this.icon()||this.buttonProps()?.icon);$label=Q0(()=>this.label()||this.buttonProps()?.label);$badge=Q0(()=>this.badge()||this.buttonProps()?.badge);$loadingIcon=Q0(()=>this.loadingIcon()||this.buttonProps()?.loadingIcon);$badgeSeverity=Q0(()=>this.badgeSeverity()||this.buttonProps()?.badgeSeverity);showLabel=Q0(()=>!this.contentTemplate()&&this.$label());showBadge=Q0(()=>!this.contentTemplate()&&this.$badge());hasIcon=Q0(()=>this.$icon()||this.iconTemplate()||this.loadingIcon()||this.loadingIconTemplate());$outlined=Q0(()=>this.outlined()||this.variant()===`outlined`||this.buttonProps()?.outlined||this.buttonProps()?.variant===`outlined`);$text=Q0(()=>this.text()||this.variant()===`text`||this.buttonProps()?.text||this.buttonProps()?.variant===`text`);$iconOnly=Q0(()=>this.iconOnly()||this.hasIcon()&&!this.$label()&&!this.$badge());dataP=Q0(()=>this.cn({[this.size()]:this.size(),"icon-only":this.$iconOnly(),loading:this.$loading(),fluid:this.hasFluid(),rounded:this.rounded(),raised:this.raised(),outlined:this.$outlined(),text:this.$text(),link:this.link(),vertical:(this.iconPos()===`top`||this.iconPos()===`bottom`)&&this.$label()}));dataIconP=Q0(()=>this.cn({[this.iconPos()]:this.iconPos(),[this.size()]:this.size()}));dataLabelP=Q0(()=>this.cn({[this.size()]:this.size(),"icon-only":this.$iconOnly()}));onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}getLoadingIconTemplateContext(){return{class:this.cx(`loadingIcon`),pt:this.ptm(`loadingIcon`)}}getIconTemplateContext(){return{class:this.cx(`icon`),pt:this.ptm(`icon`)}}static ɵfac=(()=>{let t;return function(o){return(t||(t=Pa(dt)))(o||dt)}})();static ɵcmp=(function(){let t=[`content`],n=[`loadingicon`],o=[`icon`],i=[`*`];function a(m,B){m&1&&Vy(0)}function d(m,B){if(m&1&&Fy(0,`span`,5),m&2){let l=qT(3);h0(l.cn(l.cx(`loadingIcon`),`pi-spin`,l.$loadingIcon())),Py(`pBind`,l.ptm(`loadingIcon`)),Ly(`aria-hidden`,!0)}}function b(m,B){if(m&1&&(Rh(),Fy(0,`svg`,6)),m&2){let l=qT(3);h0(l.cn(l.cx(`loadingIcon`),l.cx(`spinnerIcon`))),Py(`spin`,!0)(`pBind`,l.ptm(`loadingIcon`)),Ly(`aria-hidden`,!0)}}function f(m,B){if(m&1&&AT(0,d,1,4,`span`,2)(1,b,1,5,`:svg:svg`,4),m&2){let l=qT(2);xT(l.$loadingIcon()?0:1)}}function h(m,B){m&1&&Vy(0)}function c(m,B){if(m&1&&Ry(0,h,1,0,`ng-container`,7),m&2){let l=qT(2);Py(`ngTemplateOutlet`,l.loadingIconTemplate())(`ngTemplateOutletContext`,l.getLoadingIconTemplateContext())}}function v(m,B){if(m&1&&AT(0,f,2,1)(1,c,1,2,`ng-container`),m&2){let l=qT();xT(l.loadingIconTemplate()?1:0)}}function s(m,B){if(m&1&&Fy(0,`span`,5),m&2){let l=qT(2);h0(l.cn(l.cx(`icon`),l.$icon())),Py(`pBind`,l.ptm(`icon`)),Ly(`data-p`,l.dataIconP())}}function _(m,B){m&1&&Vy(0)}function tt(m,B){if(m&1&&Ry(0,_,1,0,`ng-container`,7),m&2){let l=qT(2);Py(`ngTemplateOutlet`,l.iconTemplate())(`ngTemplateOutletContext`,l.getIconTemplateContext())}}function et(m,B){if(m&1&&(AT(0,s,1,4,`span`,2),AT(1,tt,1,2,`ng-container`)),m&2){let l=qT();xT(l.$icon()&&!l.iconTemplate()?0:-1),MS(),xT(!l.icon()&&l.iconTemplate()?1:-1)}}function H(m,B){if(m&1&&(ka(0,`span`,5),S0(1),Wd()),m&2){let l=qT();h0(l.cx(`label`)),Py(`pBind`,l.ptm(`label`)),Ly(`aria-hidden`,l.$icon()&&!l.$label())(`data-p`,l.dataLabelP()),MS(),lv(l.$label())}}function gn(m,B){if(m&1&&Fy(0,`p-badge`,3),m&2){let l=qT();Py(`value`,l.$badge())(`severity`,l.$badgeSeverity())(`pt`,l.ptm(`pcBadge`))(`unstyled`,l.unstyled())}}return Ty({type:dt,selectors:[[`p-button`]],contentQueries:function(B,l,nt){B&1&&Yy(nt,l.contentTemplate,t,4)(nt,l.loadingIconTemplate,n,4)(nt,l.iconTemplate,o,4),B&2&&XT(3)},inputs:{hostName:[1,`hostName`],type:[1,`type`],badge:[1,`badge`],disabled:[1,`disabled`],raised:[1,`raised`],rounded:[1,`rounded`],text:[1,`text`],plain:[1,`plain`],outlined:[1,`outlined`],link:[1,`link`],tabindex:[1,`tabindex`],size:[1,`size`],variant:[1,`variant`],style:[1,`style`],styleClass:[1,`styleClass`],badgeSeverity:[1,`badgeSeverity`],ariaLabel:[1,`ariaLabel`],autofocus:[1,`autofocus`],iconPos:[1,`iconPos`],icon:[1,`icon`],label:[1,`label`],loading:[1,`loading`],loadingIcon:[1,`loadingIcon`],severity:[1,`severity`],buttonProps:[1,`buttonProps`],fluid:[1,`fluid`],iconOnly:[1,`iconOnly`]},outputs:{onClick:`onClick`,onFocus:`onFocus`,onBlur:`onBlur`},features:[O0([ut,{provide:ln,useExisting:dt},{provide:R,useExisting:dt}]),dT([C]),Ay],ngContentSelectors:i,decls:7,vars:18,consts:[[`pRipple`,``,3,`click`,`focus`,`blur`,`disabled`,`pAutoFocus`,`pBind`],[4,`ngTemplateOutlet`],[3,`class`,`pBind`],[3,`value`,`severity`,`pt`,`unstyled`],[`data-p-icon`,`spinner`,3,`class`,`spin`,`pBind`],[3,`pBind`],[`data-p-icon`,`spinner`,3,`spin`,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(B,l){B&1&&(Gy(),ka(0,`button`,0),$y(`click`,function(ct){return l.onClick.emit(ct)})(`focus`,function(ct){return l.onFocus.emit(ct)})(`blur`,function(ct){return l.onBlur.emit(ct)}),zy(1),Ry(2,a,1,0,`ng-container`,1),AT(3,v,2,1),AT(4,et,2,2),AT(5,H,2,6,`span`,2),AT(6,gn,1,4,`p-badge`,3),Wd()),B&2&&(f0(l.mergedStyle()),h0(l.cn(l.cx(`root`),l.styleClass(),l.buttonProps()?.styleClass)),Py(`disabled`,l.$disabled())(`pAutoFocus`,l.$autofocus())(`pBind`,l.ptm(`root`)),Ly(`type`,l.$type())(`aria-label`,l.$ariaLabel())(`tabindex`,l.$tabindex())(`data-p`,l.dataP())(`data-p-disabled`,l.$disabled())(`data-p-severity`,l.$severity()),MS(2),Py(`ngTemplateOutlet`,l.contentTemplate()),MS(),xT(l.$loading()?3:-1),MS(),xT(l.$loading()?-1:4),MS(),xT(l.showLabel()?5:-1),MS(),xT(l.showBadge()?6:-1))},dependencies:[iM,Ht,nn,en,an,le,C],encapsulation:2})})()};var dn=new T(`BUTTON_ICON_INSTANCE`);var un=class Ct extends ${componentName=`ButtonIcon`;pButtonIconPT=jH();pButtonUnstyled=jH();$pcButtonIcon=D(dn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});constructor(){super(),ai(()=>{let t=this.pButtonIconPT();t&&this.directivePT.set(t)}),ai(()=>{this.pButtonUnstyled()&&this.directiveUnstyled.set(this.pButtonUnstyled())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=function(n){return new(n||Ct)};static ɵdir=Ka({type:Ct,selectors:[[``,`pButtonIcon`,``]],hostVars:2,hostBindings:function(n,o){n&2&&tv(`p-button-icon`,!o.$unstyled()&&!0)},inputs:{pButtonIconPT:[1,`pButtonIconPT`],pButtonUnstyled:[1,`pButtonUnstyled`]},features:[O0([ut,{provide:dn,useExisting:Ct},{provide:R,useExisting:Ct}]),dT([C]),Ay]})};var cn=new T(`BUTTON_LABEL_INSTANCE`);var pn=class Bt extends ${componentName=`ButtonLabel`;pButtonLabelPT=jH();pButtonLabelUnstyled=jH();$pcButtonLabel=D(cn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});constructor(){super(),ai(()=>{let t=this.pButtonLabelPT();t&&this.directivePT.set(t)}),ai(()=>{this.pButtonLabelUnstyled()&&this.directiveUnstyled.set(this.pButtonLabelUnstyled())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=function(n){return new(n||Bt)};static ɵdir=Ka({type:Bt,selectors:[[``,`pButtonLabel`,``]],hostVars:2,hostBindings:function(n,o){n&2&&tv(`p-button-label`,!o.$unstyled()&&!0)},inputs:{pButtonLabelPT:[1,`pButtonLabelPT`],pButtonLabelUnstyled:[1,`pButtonLabelUnstyled`]},features:[O0([ut,{provide:cn,useExisting:Bt},{provide:R,useExisting:Bt}]),dT([C]),Ay]})};var bn=new T(`BUTTON_DIRECTIVE_INSTANCE`);var ki=class wt extends ${componentName=`Button`;pButton=jH(void 0);pButtonPT=jH();pButtonUnstyled=jH();hostName=jH(``);text=jH(!1,{transform:$H});plain=jH(!1,{transform:$H});raised=jH(!1,{transform:$H});size=jH();outlined=jH(!1,{transform:$H});link=jH(!1,{transform:$H});rounded=jH(!1,{transform:$H});fluid=jH(void 0,{transform:$H});variant=jH();iconOnly=jH(!1,{transform:$H});loading=jH(!1,{transform:$H});severity=jH();$pcButtonDirective=D(bn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});pcFluid=D(oe,{optional:!0,host:!0,skipSelf:!0});_componentStyle=D(ut);iconSignal=HH(un,{descendants:!1});labelSignal=HH(pn,{descendants:!1});isIconOnly=Q0(()=>!!(!this.labelSignal()&&this.iconSignal()));styleClass=Q0(()=>{if(this.$unstyled())return``;let t=this.pButton(),n=typeof t==`object`&&t!==null?t:{},o=typeof t==`string`&&t!==``?t:void 0,i=n.severity??o??this.severity(),a=n.size??this.size(),d=n.variant??this.variant(),b=this.cn(`p-button`,`p-component`,{"p-button-icon-only":this.iconOnly()||n.iconOnly||this.isIconOnly(),"p-button-loading":this.loading(),"p-disabled":this.loading(),"p-button-text":this.text()||d===`text`||n.text,"p-button-outlined":this.outlined()||d===`outlined`||n.outlined,"p-button-link":this.link()||d===`link`||n.link,"p-button-plain":this.plain()||n.plain,"p-button-raised":this.raised()||n.raised,"p-button-rounded":this.rounded()||n.rounded,"p-button-sm":a===`small`,"p-button-lg":a===`large`,"p-button-fluid":this.fluid()??n.fluid??!!this.pcFluid,[`p-button-${i}`]:!!i});return n.styleClass?`${b} ${n.styleClass}`:b});hostStyle=Q0(()=>{let t=this.pButton();return(typeof t==`object`&&t!==null?t:{}).style??null});constructor(){super(),ai(()=>{let t=this.pButtonPT();t&&this.directivePT.set(t)}),ai(()=>{let t=this.pButtonUnstyled();t!==void 0&&this.directiveUnstyled.set(t)})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}static ɵfac=function(n){return new(n||wt)};static ɵdir=Ka({type:wt,selectors:[[``,`pButton`,``]],contentQueries:function(n,o,i){n&1&&Yy(i,o.iconSignal,un,4)(i,o.labelSignal,pn,4),n&2&&XT(2)},hostVars:4,hostBindings:function(n,o){n&2&&(f0(o.hostStyle()),h0(o.styleClass()))},inputs:{pButton:[1,`pButton`],pButtonPT:[1,`pButtonPT`],pButtonUnstyled:[1,`pButtonUnstyled`],hostName:[1,`hostName`],text:[1,`text`],plain:[1,`plain`],raised:[1,`raised`],size:[1,`size`],outlined:[1,`outlined`],link:[1,`link`],rounded:[1,`rounded`],fluid:[1,`fluid`],variant:[1,`variant`],iconOnly:[1,`iconOnly`],loading:[1,`loading`],severity:[1,`severity`]},features:[O0([ut,{provide:bn,useExisting:wt},{provide:R,useExisting:wt}]),dT([C,Ht]),Ay]})};var _i=class de{static ɵfac=function(n){return new(n||de)};static ɵmod=Nr({type:de});static ɵinj=On({imports:[Dn]})};export{nn as _,Ht as a,Lo as c,_i as d,an as f,le as g,ki as h,Dn as i,Oo as l,je as m,Ao as n,Je as o,en as p,C as r,Kn as s,$ as t,R as u,oe as v,se as y};