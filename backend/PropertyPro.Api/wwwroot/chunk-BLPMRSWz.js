import{r as C,t as $,u as R}from"./chunk-BhCtxP0f.js";import{At as Pa,Cr as qT,D,Et as On,Gn as h0,Gt as S0,In as dT,Jn as iM,K as HH,Kt as T,Mt as Py,Pt as Q0,Qr as zy,Rt as R$1,U as Gy,Zn as jH,_ as Ay,bt as Nr,d as $H,ft as Ly,ht as MS,in as Wd,m as AT,on as XT,or as lv,pn as Yy,pr as oD,qr as xT,qt as Ty,rr as ka,tn as Vy,w as C8,xt as O0,z as Fy}from"./main-LWPR6MEZ.js";var L=`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`;var ee={root:({instance:c})=>{let i=c.severity(),t=c.rounded();return[`p-tag p-component`,{"p-tag-info":i===`info`,"p-tag-success":i===`success`,"p-tag-warn":i===`warn`,"p-tag-danger":i===`danger`,"p-tag-secondary":i===`secondary`,"p-tag-contrast":i===`contrast`,"p-tag-rounded":t}]},icon:`p-tag-icon`,label:`p-tag-label`};var U=class m extends oD{name=`tag`;style=L;classes=ee;static ɵfac=(()=>{let t;return function(d){return(t||(t=Pa(m)))(d||m)}})();static ɵprov=R$1({token:m,factory:m.ɵfac})};var W=new T(`TAG_INSTANCE`);var te=class r extends ${componentName=`Tag`;$pcTag=D(W,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(C,{self:!0});severity=jH();value=jH();icon=jH();rounded=jH(!1,{transform:$H});iconTemplate=HH(`icon`,{descendants:!1});_componentStyle=D(U);dataP=Q0(()=>{let t=this.severity(),o=this.rounded();return this.cn({rounded:o,[t]:t})});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let t;return function(d){return(t||(t=Pa(r)))(d||r)}})();static ɵcmp=(function(){let t=[`icon`],o=[`*`];function d(n,a){if(n&1&&Fy(0,`span`,1),n&2){let e=qT(2);h0(e.cn(e.cx(`icon`),e.icon())),Py(`pBind`,e.ptm(`icon`))}}function X(n,a){if(n&1&&AT(0,d,1,3,`span`,0),n&2){let e=qT();xT(e.icon()?0:-1)}}function Y(n,a){if(n&1&&(ka(0,`span`,1),Vy(1,2),Wd()),n&2){let e=qT();h0(e.cx(`icon`)),Py(`pBind`,e.ptm(`icon`)),MS(),Py(`ngTemplateOutlet`,e.iconTemplate())}}return Ty({type:r,selectors:[[`p-tag`]],contentQueries:function(a,e,Z){a&1&&Yy(Z,e.iconTemplate,t,4),a&2&&XT()},hostVars:3,hostBindings:function(a,e){a&2&&(Ly(`data-p`,e.dataP()),h0(e.cx(`root`)))},inputs:{severity:[1,`severity`],value:[1,`value`],icon:[1,`icon`],rounded:[1,`rounded`]},features:[O0([U,{provide:W,useExisting:r},{provide:R,useExisting:r}]),dT([C]),Ay],ngContentSelectors:o,decls:5,vars:5,consts:[[3,`class`,`pBind`],[3,`pBind`],[3,`ngTemplateOutlet`]],template:function(a,e){a&1&&(Gy(),zy(0),AT(1,X,1,1)(2,Y,2,4,`span`,0),ka(3,`span`,1),S0(4),Wd()),a&2&&(MS(),xT(e.iconTemplate()?2:1),MS(2),h0(e.cx(`label`)),Py(`pBind`,e.ptm(`label`)),MS(),lv(e.value()))},dependencies:[iM,C8,C],encapsulation:2})})()};var Me=class x{static ɵfac=function(o){return new(o||x)};static ɵmod=Nr({type:x});static ɵinj=On({imports:[te,C8,C8]})};export{te as n,Me as t};