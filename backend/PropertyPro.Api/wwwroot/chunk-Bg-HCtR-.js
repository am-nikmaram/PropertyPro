import{n as qt}from"./chunk-fJjoDqrS.js";import"./chunk-0BHShXOs.js";import{n as q}from"./chunk-BjENDsC6.js";import{A as yn,O as qn,T as fn,_ as Xt,b as _i,c as Jt,d as M,g as Xn,h as Wt,i as Dt,k as vt,l as Kn,m as Wn,n as At,r as Ci,u as Kt,v as Yn,w as et,x as _n,y as Zn}from"./chunk-CoTU9tm0.js";import{t as o}from"./chunk-CgD9NgEe.js";import{At as Pa,Br as vb,Cr as qT,D,Et as On,Gn as h0,Gt as S0,In as dT,Jt as U,Kt as T,Mt as Py,N as Eh,Pt as Q0,Qn as je,R as FH,Rt as R,Tn as ai,Vr as vh,Wn as fv,Zn as jH,_ as Ay,a as ce,bt as Nr,d as $H,dt as LT,f as $e,ht as MS,in as Wd,m as AT,n as G,nr as kT,or as lv,p as $y,pr as oD,pt as M0,q as HT,qr as xT,qt as Ty,r as Tt,rr as ka,sr as mb,st as Ka,vr as pe,xt as O0,yr as pv,z as Fy,zr as uv}from"./main-LWPR6MEZ.js";import{d as _i$1,i as Dn,r as C,u as R$1,v as oe}from"./chunk-BhCtxP0f.js";var Ie=`
    .p-textarea {
        font-weight: dt('textarea.font.weight');
        font-size: dt('textarea.font.size');
        color: dt('textarea.color');
        background: dt('textarea.background');
        padding-block: dt('textarea.padding.y');
        padding-inline: dt('textarea.padding.x');
        border: 1px solid dt('textarea.border.color');
        transition:
            background dt('textarea.transition.duration'),
            color dt('textarea.transition.duration'),
            border-color dt('textarea.transition.duration'),
            outline-color dt('textarea.transition.duration'),
            box-shadow dt('textarea.transition.duration');
        appearance: none;
        border-radius: dt('textarea.border.radius');
        outline-color: transparent;
        box-shadow: dt('textarea.shadow');
    }

    .p-textarea:enabled:hover {
        border-color: dt('textarea.hover.border.color');
    }

    .p-textarea:enabled:focus {
        border-color: dt('textarea.focus.border.color');
        box-shadow: dt('textarea.focus.ring.shadow');
        outline: dt('textarea.focus.ring.width') dt('textarea.focus.ring.style') dt('textarea.focus.ring.color');
        outline-offset: dt('textarea.focus.ring.offset');
    }

    .p-textarea.p-invalid {
        border-color: dt('textarea.invalid.border.color');
    }

    .p-textarea.p-variant-filled {
        background: dt('textarea.filled.background');
    }

    .p-textarea.p-variant-filled:enabled:hover {
        background: dt('textarea.filled.hover.background');
    }

    .p-textarea.p-variant-filled:enabled:focus {
        background: dt('textarea.filled.focus.background');
    }

    .p-textarea:disabled {
        opacity: 1;
        background: dt('textarea.disabled.background');
        color: dt('textarea.disabled.color');
    }

    .p-textarea::placeholder {
        color: dt('textarea.placeholder.color');
    }

    .p-textarea.p-invalid::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }

    .p-textarea-fluid {
        width: 100%;
    }

    .p-textarea-resizable {
        overflow: hidden;
        resize: none;
    }

    .p-textarea-sm {
        font-size: dt('textarea.sm.font.size');
        padding-block: dt('textarea.sm.padding.y');
        padding-inline: dt('textarea.sm.padding.x');
    }

    .p-textarea-lg {
        font-size: dt('textarea.lg.font.size');
        padding-block: dt('textarea.lg.padding.y');
        padding-inline: dt('textarea.lg.padding.x');
    }
`;var Ae={root:({instance:o})=>[`p-textarea p-component`,{"p-filled":o.$filled(),"p-textarea-resizable ":o.autoResize(),"p-variant-filled":o.$variant()===`filled`,"p-textarea-fluid":o.hasFluid,"p-inputfield-sm p-textarea-sm":o.pSize()===`small`,"p-textarea-lg p-inputfield-lg":o.pSize()===`large`,"p-invalid":o.invalid()}]};var ze=class _ extends oD{name=`textarea`;style=Ie;classes=Ae;static ɵfac=(()=>{let e;return function(n){return(e||(e=Pa(_)))(n||_)}})();static ɵprov=R({token:_,factory:_.ɵfac})};var Ne=new T(`TEXTAREA_INSTANCE`);var Fe=class M$1 extends At{componentName=`Textarea`;bindDirectiveInstance=D(C,{self:!0});$pcTextarea=D(Ne,{optional:!0,skipSelf:!0})??void 0;pTextareaPT=jH();pTextareaUnstyled=jH();autoResize=jH(!1,{transform:$H});pSize=jH();variant=jH();fluid=jH(void 0,{transform:$H});invalid=jH(!1,{transform:$H});$variant=Q0(()=>this.variant()||this.config.inputVariant()||void 0);onResize=FH();get hasFluid(){return this.fluid()??!!this.pcFluid}_componentStyle=D(ze);ngControl=D(M,{optional:!0,self:!0});pcFluid=D(oe,{optional:!0,host:!0,skipSelf:!0});destroyRef=D($e);constructor(){super(),ai(()=>{let e=this.pTextareaPT();e&&this.directivePT.set(e)}),ai(()=>{this.pTextareaUnstyled()&&this.directiveUnstyled.set(this.pTextareaUnstyled())})}onInit(){this.ngControl&&this.ngControl.valueChanges&&this.ngControl.valueChanges.pipe(q(this.destroyRef)).subscribe(()=>{this.updateState()})}onAfterViewInit(){this.autoResize()&&this.resize(),this.cd.detectChanges()}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`])),this.autoResize()&&this.resize(),this.writeModelValue(this.ngControl?.value??this.el.nativeElement.value)}onInput(e){this.writeModelValue(e.target?.value),this.updateState()}resize(e){this.el.nativeElement.style.height=`auto`,this.el.nativeElement.style.height=this.el.nativeElement.scrollHeight+`px`,parseFloat(this.el.nativeElement.style.height)>=parseFloat(this.el.nativeElement.style.maxHeight)?(this.el.nativeElement.style.overflowY=`scroll`,this.el.nativeElement.style.height=this.el.nativeElement.style.maxHeight):this.el.nativeElement.style.overflow=`hidden`,this.onResize.emit(e||{})}updateState(){this.autoResize()&&this.resize()}static ɵfac=function(t){return new(t||M$1)};static ɵdir=Ka({type:M$1,selectors:[[``,`pTextarea`,``],[``,`pInputTextarea`,``]],hostVars:2,hostBindings:function(t,n){t&1&&$y(`input`,function(Ve){return n.onInput(Ve)}),t&2&&h0(n.cx(`root`))},inputs:{pTextareaPT:[1,`pTextareaPT`],pTextareaUnstyled:[1,`pTextareaUnstyled`],autoResize:[1,`autoResize`],pSize:[1,`pSize`],variant:[1,`variant`],fluid:[1,`fluid`],invalid:[1,`invalid`]},outputs:{onResize:`onResize`},features:[O0([ze,{provide:Ne,useExisting:M$1},{provide:R$1,useExisting:M$1}]),dT([C]),Ay]})};var Oe=class N{static ɵfac=function(t){return new(t||N)};static ɵmod=Nr({type:N});static ɵinj=On({})};var We=(o,i)=>i.id;function qe(o,i){o&1&&(ka(0,`div`,4),S0(1,`Loading building…`),Wd())}function Le(o,i){if(o&1&&(ka(0,`option`,9),S0(1),Wd()),o&2){let e=i.$implicit;Py(`ngValue`,e.id),MS(),uv(``,e.name,` · `,e.code)}}function He(o,i){o&1&&(ka(0,`div`,16),S0(1),Wd()),o&2&&(MS(),lv(i))}function Ue(o,i){if(o&1){let e=HT();ka(0,`form`,5),$y(`ngSubmit`,function(){vh(e);let n=qT();return Eh(n.save())}),ka(1,`h2`),S0(2,`Building information`),Wd(),ka(3,`div`,6)(4,`label`),S0(5,`Facility `),ka(6,`span`),S0(7,`*`),Wd(),ka(8,`select`,7),pv(`ngModelChange`,function(n){vh(e);let d=qT();return M0(d.form.facilityId,n)||(d.form.facilityId=n),Eh(n)}),ka(9,`option`,8),S0(10,`Select a facility`),Wd(),kT(11,Le,2,3,`option`,9,We),Wd(),mb(),Wd(),ka(13,`label`),S0(14,`Building name `),ka(15,`span`),S0(16,`*`),Wd(),ka(17,`input`,10),pv(`ngModelChange`,function(n){vh(e);let d=qT();return M0(d.form.name,n)||(d.form.name=n),Eh(n)}),Wd(),mb(),Wd(),ka(18,`label`),S0(19,`Building code `),ka(20,`span`),S0(21,`*`),Wd(),ka(22,`input`,11),pv(`ngModelChange`,function(n){vh(e);let d=qT();return M0(d.form.code,n)||(d.form.code=n),Eh(n)}),Wd(),mb(),Wd(),ka(23,`label`),S0(24,`Year built`),ka(25,`input`,12),pv(`ngModelChange`,function(n){vh(e);let d=qT();return M0(d.form.yearBuilt,n)||(d.form.yearBuilt=n),Eh(n)}),Wd(),mb(),Wd(),ka(26,`label`),S0(27,`Total area (m²)`),ka(28,`input`,13),pv(`ngModelChange`,function(n){vh(e);let d=qT();return M0(d.form.totalArea,n)||(d.form.totalArea=n),Eh(n)}),Wd(),mb(),Wd(),ka(29,`label`,14),S0(30,`Description`),ka(31,`textarea`,15),pv(`ngModelChange`,function(n){vh(e);let d=qT();return M0(d.form.description,n)||(d.form.description=n),Eh(n)}),Wd(),mb(),Wd()(),AT(32,He,2,1,`div`,16),ka(33,`div`,17),Fy(34,`p-button`,18)(35,`p-button`,19),Wd()()}if(o&2){let e,t=qT();MS(8),fv(`ngModel`,t.form.facilityId),vb(),MS(),Py(`ngValue`,0),MS(2),LT(t.facilities()),MS(6),fv(`ngModel`,t.form.name),vb(),MS(5),fv(`ngModel`,t.form.code),vb(),MS(3),fv(`ngModel`,t.form.yearBuilt),vb(),MS(3),fv(`ngModel`,t.form.totalArea),vb(),MS(3),fv(`ngModel`,t.form.description),vb(),MS(),xT((e=t.error())?32:-1,e),MS(2),Py(`text`,!0),MS(),Py(`label`,t.id?`Save changes`:`Create building`)(`loading`,t.saving())(`disabled`,t.saving())}}var Re=class o$1{api=D(o);route=D(G);router=D(ce);id=Number(this.route.snapshot.paramMap.get(`id`))||null;facilities=je([]);loading=je(!!this.id);saving=je(!1);error=je(null);form={facilityId:Number(this.route.snapshot.queryParamMap.get(`facilityId`))||0,name:``,code:``,description:null,yearBuilt:null,totalArea:null};constructor(){this.api.getFacilities().subscribe({next:i=>{this.facilities.set(i),!this.form.facilityId&&i.length&&(this.form.facilityId=i[0].id)},error:i=>this.showError(i,`Facilities could not be loaded.`)}),this.id&&this.api.getBuilding(this.id).subscribe({next:i=>{this.form=this.toRequest(i),this.loading.set(!1)},error:i=>{this.loading.set(!1),this.showError(i,`Building could not be loaded.`)}})}save(){this.saving.set(!0),this.error.set(null);let i=pe(U({},this.form),{name:this.form.name.trim(),code:this.form.code.trim(),description:this.form.description?.trim()||null});(this.id?this.api.updateBuilding(this.id,i):this.api.createBuilding(i)).subscribe({next:t=>{this.saving.set(!1),this.router.navigate([`/app/buildings`,t.id])},error:t=>{this.saving.set(!1),this.showError(t,`Building could not be saved.`)}})}toRequest(i){return{facilityId:i.facilityId,name:i.name,code:i.code,description:i.description,yearBuilt:i.yearBuilt,totalArea:i.totalArea}}showError(i,e){this.error.set(i.status===0?`The API could not be reached.`:i.error?.detail??e)}static ɵfac=function(e){return new(e||o$1)};static ɵcmp=Ty({type:o$1,selectors:[[`app-building-form`]],decls:13,vars:2,consts:[[1,`editor`],[`routerLink`,`/app/buildings`,1,`back`],[1,`pi`,`pi-arrow-left`],[1,`eyebrow`],[1,`panel`],[1,`panel`,3,`ngSubmit`],[1,`fields`],[`name`,`facilityId`,`required`,``,3,`ngModelChange`,`ngModel`],[`disabled`,``,3,`ngValue`],[3,`ngValue`],[`pInputText`,``,`name`,`name`,`required`,``,`maxlength`,`200`,3,`ngModelChange`,`ngModel`],[`pInputText`,``,`name`,`code`,`required`,``,`maxlength`,`50`,`pattern`,`[A-Za-z0-9_-]+`,3,`ngModelChange`,`ngModel`],[`pInputText`,``,`type`,`number`,`name`,`yearBuilt`,`min`,`1000`,`max`,`9999`,3,`ngModelChange`,`ngModel`],[`pInputText`,``,`type`,`number`,`name`,`totalArea`,`min`,`0`,`step`,`0.01`,3,`ngModelChange`,`ngModel`],[1,`wide`],[`pTextarea`,``,`name`,`description`,`rows`,`4`,`maxlength`,`1000`,3,`ngModelChange`,`ngModel`],[`role`,`alert`,1,`error`],[1,`actions`],[`label`,`Cancel`,`routerLink`,`/app/buildings`,3,`text`],[`type`,`submit`,`icon`,`pi pi-check`,3,`label`,`loading`,`disabled`]],template:function(e,t){e&1&&(ka(0,`section`,0)(1,`a`,1),Fy(2,`i`,2),S0(3,` Back to buildings`),Wd(),ka(4,`header`)(5,`span`,3),S0(6,`PROPERTY PORTFOLIO`),Wd(),ka(7,`h1`),S0(8),Wd(),ka(9,`p`),S0(10,`Building information and facility assignment.`),Wd()(),AT(11,qe,2,0,`div`,4)(12,Ue,36,12,`form`,4),Wd()),e&2&&(MS(8),lv(t.id?`Edit building`:`Add a building`),MS(3),xT(t.loading()?11:12))},dependencies:[Kn,Xn,Yn,Zn,et,_n,Dt,qn,Wn,vt,Kt,Jt,Xt,Wt,yn,fn,Tt,_i$1,Dn,qt,Ci,_i,Oe,Fe],styles:[`.editor[_ngcontent-%COMP%]{display:grid;gap:20px;max-width:900px;margin:0 auto;color:#18314b}.back[_ngcontent-%COMP%]{display:flex;gap:8px;width:max-content;color:#63788a;font-size:12px;text-decoration:none}.eyebrow[_ngcontent-%COMP%]{color:#7f91a2;font-size:9px;font-weight:700;letter-spacing:.13em}h1[_ngcontent-%COMP%]{margin:9px 0 5px;font-size:32px;letter-spacing:-.05em}header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:#8290a0;font-size:12px}.panel[_ngcontent-%COMP%]{padding:23px;border:1px solid #e7edf2;border-radius:13px;background:#fff}.panel[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 20px;font-size:15px}.fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:16px}.fields[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:7px;color:#40586c;font-size:11px;font-weight:600}.fields[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#bf5159}.fields[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{grid-column:1/-1}.fields[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .fields[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], .fields[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:100%;min-height:40px;padding:9px 11px;border:1px solid #dce4eb;border-radius:8px;background:#fff;color:#354f66;font:12px inherit}.fields[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{resize:vertical}.actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:10px;margin-top:22px;padding-top:18px;border-top:1px solid #edf1f4}.error[_ngcontent-%COMP%]{margin-top:15px;padding:11px;border:1px solid #f0d8d9;border-radius:8px;color:#9e4c51;background:#fff8f7;font-size:12px}@media(max-width:600px){.panel[_ngcontent-%COMP%]{padding:16px}.fields[_ngcontent-%COMP%]{grid-template-columns:1fr}.fields[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{grid-column:auto}}`]})};export{Re as BuildingFormComponent};