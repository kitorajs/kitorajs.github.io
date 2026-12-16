import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t}from"./toaster-CDi7tJ5S.js";import{t as n}from"./truncate-DOZNA87k.js";import{n as r,t as i}from"./avatar-DcunGOKi.js";import{t as a}from"./data-grid-sort-Qw6Ck2u0.js";import{t as o}from"./bookmark-Dt6C2jLT.js";import{t as s}from"./chevron-up-CnLpPyUP.js";import{Ct as c,Dt as l,E as u,Et as d,Q as f,St as p,X as m,Y as h,Z as g,at as _,bt as v,c as y,it as b,st as x,tt as S,xt as C}from"./data-grid-highlight-CxZD7b_Q.js";import{t as w}from"./columns-3-CaKY7m6z.js";import{t as T}from"./eye-CHhnFH1J.js";import{s as E}from"./kit-docs-BoW1wTRy.js";import{t as D}from"./layout-grid-CxCX6fz1.js";import{t as O}from"./pin-off-COcGAUFX.js";import{t as ee}from"./pin-DcNGuhvN.js";import{t as te}from"./plus-BkUxzbpE.js";import{t as k}from"./send-lrhpypTi.js";import{t as A}from"./star-BGfNyI46.js";import{t as j}from"./table-2-BIGx0gfD.js";import{t as ne}from"./trash-2-B9in_qsl.js";import{t as re}from"./handle-Bp91DWeE.js";import{n as ie}from"./menu-overlay-item-TmpnxXbK.js";import{t as ae}from"./input-C48o4V5d.js";import{t as oe}from"./autofocus-DeMt2DPH.js";import{a as se,i as ce,n as le,r as ue}from"./parts-UFIahkW_.js";import{t as de}from"./preset-DQn2iTdp.js";import{c as fe}from"./confirm-NElNvcNq.js";import{i as pe,n as me}from"./presets-BnZLEC4d.js";import{a as he,o as ge}from"./provider-CuDey1HS.js";import{n as M}from"./kbd-B_Zn4gb2.js";import{c as _e,i as ve,l as ye,n as be,t as xe}from"./select-sLKid4Mx.js";import{Bn as Se,Gn as N,Ki as Ce,Ln as we,Rc as Te,Tn as P,Ui as Ee,Un as F,Ur as De,Wi as Oe,Zc as ke,Zn as Ae,gt as je,ki as I,nr as Me,pi as L,tl as Ne}from"./index-D4B7C8-8.js";import{t as Pe}from"./badge-DSG76Gbs.js";import{t as Fe}from"./button-group-B7JFDHQV.js";import{n as Ie,t as Le}from"./key-hint-BgeIYmiZ.js";import{n as Re,t as ze}from"./data-grid-density-toggle-2yR-RdWI.js";import{t as Be}from"./data-grid-view-C5o0H0bT.js";import{t as Ve}from"./cards-layout-DZ8jgUqq.js";import{n as He,t as Ue}from"./data-grid-export-button-B75SEmkk.js";import{t as We}from"./data-grid-selection-indicator-Bq6l5N55.js";import{n as Ge,r as Ke,t as qe}from"./data-grid-bulk-actions-BVkVTT65.js";import{t as Je}from"./data-grid-group-by-BWNelHLt.js";import{t as Ye}from"./filter-bar-DxMAK7ig.js";import{t as Xe}from"./save-view-dialog-DjMzWEcR.js";import{t as Ze}from"./data-grid-pagination-LF2CirC7.js";import{t as Qe}from"./data-grid-column-visibility-DeSPY2sL.js";import"./kit-gallery-TZ1_t4SW.js";import{t as $e}from"./example-EbCS4TYG.js";var et=Ce(`bookmark-check`,[[`path`,{d:`m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z`,key:`169p4p`}],[`path`,{d:`m9 10 2 2 4-4`,key:`1gnqz4`}]]),tt=Ce(`star-off`,[[`path`,{d:`M8.34 8.34 2 9.27l5 4.87L5.82 21 12 17.77 18.18 21l-.59-3.43`,key:`16m0ql`}],[`path`,{d:`M18.42 12.76 22 9.27l-6.91-1L12 2l-1.44 2.91`,key:`1vt8nq`}],[`line`,{x1:`2`,x2:`22`,y1:`2`,y2:`22`,key:`a6p6uj`}]]),R=ke();function nt({layouts:e=[],hideTable:t}){let{layoutId:n,setLayoutId:r}=c(),i=t?e:[{id:`table`,label:`Table`,icon:j,render:()=>null},...e];return i.length<=1?null:(0,R.jsx)(Fe,{children:i.map(e=>{let t=e.icon??rt(e.id),i=n===e.id;return(0,R.jsx)(u,{label:e.label,className:`md:hidden`,children:(0,R.jsxs)(L,{size:`sm`,variant:i?`secondary`:`outline`,onClick:()=>r(e.id),"aria-label":e.label,children:[t?(0,R.jsx)(t,{}):null,(0,R.jsx)(`span`,{className:`hidden md:inline`,children:e.label})]})},e.id)})})}function rt(e){return e===`table`?j:e===`cards`?w:e===`kanban`?D:null}var z=e(Ne(),1);function it({title:e,description:t,body:n,footer:r,width:i=`md`,stepper:a=!0,className:o}){let{rows:l,getRowId:u}=C(),{detailRowId:d,setDetailRowId:f}=c(),p=d?l.findIndex(e=>u(e)===d):-1,m=p>=0?l[p]:null,[h,g]=z.useState(m);m&&m!==h&&g(m);let _=m??h,v=e=>{let t=l[p+e];t&&f(u(t))};return(0,R.jsx)(P,{children:(0,R.jsx)(pe,{open:!!m,onOpenChange:e=>{e||f(null)},side:`end`,width:i,title:_?e?e(_):(0,R.jsx)(`span`,{className:`font-mono`,children:u(_)}):``,description:_&&t?t(_):void 0,headerActions:a?(0,R.jsxs)(`div`,{className:`flex items-center gap-0.5`,children:[(0,R.jsx)(L,{variant:`ghost`,size:`icon-sm`,"aria-label":`Previous row`,disabled:p<=0,onClick:()=>v(-1),children:(0,R.jsx)(s,{})}),(0,R.jsx)(L,{variant:`ghost`,size:`icon-sm`,"aria-label":`Next row`,disabled:p<0||p>=l.length-1,onClick:()=>v(1),children:(0,R.jsx)(Ee,{})})]}):null,footer:_&&r?r(_):void 0,bodyClassName:o,children:_?n(_):null})})}var at=`Could not update the selected rows. Try again.`;function ot({columns:e}){let{mutators:t,rows:n,getRowId:r,history:i}=C(),{bulkEditColumnId:a,setBulkEditColumnId:o,selectedIds:s}=c(),[u]=z.useState(()=>re()),f=t.bulkUpdate,p=t=>{let n=e.find(e=>e.id===t);return n?.meta?.edit?{col:n,editConfig:n.meta.edit}:null},m=!!f&&p(a)!==null;return z.useEffect(()=>{if(m&&a){let e=document.activeElement,t=e instanceof HTMLElement&&e!==document.body?ie(e)??e:null;u.open(a,t)}else u.close()},[m,a,u]),f?(0,R.jsx)(P,{children:(0,R.jsx)(de,{kind:`dialog`,surface:`center`,presentation:{size:`sm`},handle:u,onOpenChange:e=>{e||o(null)},content:e=>{let t=p(e);if(!t)return null;let{col:a,editConfig:o}=t,c=a.meta?.label??(typeof a.header==`string`?a.header:a.id);return(0,R.jsx)(st,{label:c,count:s.length,editConfig:o,onApply:async e=>{let t=o.type===`number`?e===``?null:Number(e):e,u=o.patch(t),p=n.filter(e=>s.includes(r(e))).map(e=>({rowId:r(e),before:o.patch(d(e,a)),after:u}));await f(s,u),i?.track(l.bulkEdit(c,s.length),p)}})}})}):null}function st({label:e,count:t,editConfig:n,onApply:r}){let i=De(),[a,o]=z.useState(``),[s,c]=z.useState(!1),l=z.useId(),u=`New ${e}`,d=()=>{a===``||i.busy||(c(!1),i.run(()=>r(a)).then(()=>i.resolve(),()=>c(!0)))},f=s&&!i.busy,p={[oe]:``};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(ce,{title:`Bulk edit ${e}`,description:(0,R.jsxs)(R.Fragment,{children:[`Apply a new value to `,t,` `,t===1?`row`:`rows`,` via`,` `,(0,R.jsx)(`code`,{className:`rounded bg-muted px-1 py-0.5 font-mono text-[11px]`,children:`mutators.bulkUpdate`}),`.`]})}),(0,R.jsxs)(le,{className:`flex flex-col gap-2`,children:[n.type===`select`?(0,R.jsxs)(xe,{items:n.options,value:a===``?null:a,onValueChange:e=>o(e??``),disabled:i.busy,children:[(0,R.jsx)(_e,{...p,size:`sm`,"aria-label":u,"aria-describedby":f?l:void 0,className:`w-full text-xs`,children:(0,R.jsx)(ye,{placeholder:`Choose…`})}),(0,R.jsx)(be,{alignItemWithTrigger:!1,className:`text-xs`,children:n.options.map(e=>(0,R.jsx)(ve,{value:e.value,children:e.label},e.value))})]}):(0,R.jsx)(ae,{...p,value:a,type:n.type===`number`?`number`:`text`,placeholder:n.placeholder,"aria-label":u,"aria-describedby":f?l:void 0,disabled:i.busy,className:`h-7`,onChange:e=>o(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),d())},...n.type===`number`?{min:n.min,max:n.max,step:n.step}:{}}),f?(0,R.jsx)(`p`,{id:l,role:`alert`,className:`rounded-md bg-destructive/10 px-2 py-1.5 text-xs text-destructive`,children:fe(i.error,at)}):null]}),(0,R.jsxs)(ue,{children:[(0,R.jsx)(L,{size:`sm`,variant:`outline`,onClick:()=>void i.close(`close-button`),disabled:i.busy,children:`Cancel`}),(0,R.jsxs)(L,{size:`sm`,onClick:d,disabled:i.busy||a===``,children:[i.busy?(0,R.jsx)(se,{}):null,i.busy?`Applying…`:`Apply to ${t}`]})]})]})}var ct=[{id:_.focusSearch,handler:`onSlash`,title:`Focus search`},{id:_.openFilters,handler:`onF`,title:`Open filter picker`},{id:_.openViews,handler:`onV`,title:`Open views menu`},{id:_.openColumns,handler:`onC`,title:`Toggle column visibility`},{id:_.openSort,handler:`onS`,title:`Open sort dropdown`},{id:_.showShortcuts,handler:`onQuestion`,title:`Show keyboard shortcuts`}];function lt(e){let t=he(),n=z.useRef(e);n.current=e;let r=ct.filter(t=>e[t.handler]!==void 0).map(e=>e.id).join(` `);z.useEffect(()=>{if(r===``)return;let e=new Set(r.split(` `)),i={};for(let t of ct)e.has(t.id)&&(i[t.id]={title:t.title,category:b,run:()=>n.current[t.handler]?.()});let a=x.filter(t=>e.has(t.command)),o=t.register(i,`datagrid`),s=t.keymap.add(`default`,a,{source:`datagrid`});return()=>{s.dispose(),o()}},[t,r])}function ut({searchInputRef:e,disabled:t,onOpenColumns:n,onOpenSort:r,onOpenViews:i}){let a=c();return lt({onSlash:t?.slash?void 0:()=>e?.current?.focus(),onF:t?.f?void 0:()=>a.setFilterPickerOpen(!0),onQuestion:t?.question?void 0:()=>a.setShortcutsHelpOpen(!0),onS:t?.s?void 0:r,onV:t?.v?void 0:i,onC:t?.c?void 0:n}),null}var dt=[{title:`Navigation`,rows:[{keys:[`/`],label:`Focus search`,command:_.focusSearch},{keys:[`?`],label:`Show this help`,command:_.showShortcuts},{keys:[`Escape`],label:`Close popovers / dialogs`},{keys:[`o`],label:`Open the focused card or row (cards, kanban, virtual)`}]},{title:`Cells`,rows:[{keys:[`Enter`,`F2`],label:`Edit the focused editable cell (or double-click it)`,command:_.editCell},{keys:[`Escape`],label:`Cancel the edit`}]},{title:`Toolbar`,rows:[{keys:[`f`],label:`Open filter picker`,command:_.openFilters},{keys:[`s`],label:`Open sort dropdown`,command:_.openSort},{keys:[`v`],label:`Open views menu`,command:_.openViews},{keys:[`c`],label:`Toggle column visibility`,command:_.openColumns}]},{title:`Lists / dropdowns`,rows:[{keys:[`ArrowUp`,`ArrowDown`],label:`Move highlight`},{keys:[`Home`,`End`],label:`Jump to ends`},{keys:[`Enter`],label:`Select highlighted item`},{keys:[`Space`],label:`Toggle in multi-select`}]},{title:`Boolean filter`,rows:[{keys:[`t`,`y`],label:`True`},{keys:[`n`,`f`],label:`False`}]}];function ft({sections:e=dt,title:t=`Keyboard shortcuts`,description:n=`Speed-up shortcuts available across the grid.`}){let{shortcutsHelpOpen:r,setShortcutsHelpOpen:i}=c();return(0,R.jsx)(P,{children:(0,R.jsx)(me,{open:r,onOpenChange:e=>i(e),title:t,description:n,size:`md`,children:(0,R.jsx)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2`,children:e.map(e=>(0,R.jsxs)(`section`,{children:[(0,R.jsx)(`h3`,{className:`mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground`,children:e.title}),(0,R.jsx)(`ul`,{className:`space-y-1.5`,children:e.rows.map((e,t)=>(0,R.jsxs)(`li`,{className:`flex items-center justify-between gap-3 text-[12.5px]`,children:[(0,R.jsx)(`span`,{className:`text-foreground/80`,children:e.label}),e.command?(0,R.jsx)(ht,{command:e.command,fallback:e.keys}):(0,R.jsx)(mt,{keys:e.keys})]},t))})]},e.title))})})})}function pt({keys:e,render:t}){return(0,R.jsx)(`span`,{className:`flex items-center gap-1`,children:e.map((e,n)=>(0,R.jsxs)(z.Fragment,{children:[n>0?(0,R.jsx)(`span`,{className:`text-[10px] text-muted-foreground`,children:`/`}):null,t(e)]},e))})}function mt({keys:e}){let t=ge();return(0,R.jsx)(pt,{keys:e,render:e=>(0,R.jsx)(M,{binding:e,...t?{platform:t.platform}:{}})})}function ht({command:e,fallback:t}){let n=ge(),r=Ie(e,t);return r.length===0?(0,R.jsx)(`span`,{className:`text-[11px] text-muted-foreground`,children:`unbound`}):(0,R.jsx)(pt,{keys:r,render:e=>(0,R.jsx)(M,{binding:e,...n?{platform:n.platform}:{}})})}var B={q:`q`,f:`f`,s:`s`,p:`p`,ps:`ps`,v:`v`,hc:`hc`,co:`co`,d:`d`,l:`l`},gt={search:`q`,filters:`f`,sort:`s`,pagination:`p`,pageSize:`ps`,viewId:`v`,hiddenColumns:`hc`,columnOrder:`co`,density:`d`,layoutId:`l`};function V(e){return new Set((e?.exclude??[]).map(e=>gt[e]))}function H(e,t){let n=e?.namespace;return n?`${n}.${t}`:t}function _t(e){return encodeURIComponent(JSON.stringify(e))}function vt(e,t){if(!e)return t;try{return JSON.parse(decodeURIComponent(e))}catch{return t}}function yt(e){return e.map(e=>`${e.fieldId}:${e.direction}`).join(`,`)}function bt(e){return e?e.split(`,`).map(e=>{let[t,n]=e.split(`:`);return!t||n!==`asc`&&n!==`desc`?null:{fieldId:t,direction:n}}).filter(Boolean):[]}function U(e,t){let n=V(t),r=r=>n.has(r)?null:e.get(H(t,B[r])),i={},a=r(`q`);a!==null&&(i.search=a);let o=r(`f`);o!==null&&(i.filters=vt(o,[]));let s=r(`s`);s!==null&&(i.sort=bt(s));let c=r(`p`),l=r(`ps`);!n.has(`p`)&&(c!==null||l!==null)&&(i.pagination={direction:`forward`,cursor:null,page:c?Math.max(1,Number(c)||1):1}),l!==null&&(i.pageSize=Math.max(1,Number(l)||20));let u=r(`v`);u!==null&&(i.viewId=u||null);let d=r(`hc`);d!==null&&(i.hiddenColumns=d?d.split(`,`):[]);let f=r(`co`);f!==null&&(i.columnOrder=f?f.split(`,`):[]);let p=r(`d`);(p===`compact`||p===`comfortable`)&&(i.density=p);let m=r(`l`);return m!==null&&(i.layoutId=m),i}function xt(e,t,n){let r=V(n),i=(t,i)=>{if(r.has(t))return;let a=H(n,B[t]);i===null||i===``?e.delete(a):e.set(a,i)};return i(`q`,t.search||null),i(`f`,t.filters.length?_t(t.filters):null),i(`s`,t.sort.length?yt(t.sort):null),i(`p`,t.pagination.page>1?String(t.pagination.page):null),i(`ps`,t.pageSize===(n?.defaultPageSize??20)?null:String(t.pageSize)),i(`v`,t.viewId),i(`hc`,t.hiddenColumns.length?t.hiddenColumns.join(`,`):null),i(`co`,t.columnOrder.length?t.columnOrder.join(`,`):null),i(`d`,t.density===`comfortable`?null:t.density),i(`l`,t.layoutId===`table`?null:t.layoutId),e}function St(e={}){let{enabled:t=!0,mode:n=`replace`}=e,r=c(),i=z.useRef(!1),a=z.useRef({ui:r,options:e});a.current={ui:r,options:e},z.useEffect(()=>{if(!t||typeof window>`u`)return;let{ui:e,options:n}=a.current,r=U(new URLSearchParams(window.location.search),n);r.search!==void 0&&e.setSearch(r.search),r.filters!==void 0&&e.setFilters(r.filters),r.sort!==void 0&&e.setSort(r.sort),r.pageSize!==void 0&&e.setPageSize(r.pageSize),r.pagination!==void 0&&e.setPagination(r.pagination),r.viewId!==void 0&&e.setViewId(r.viewId),r.hiddenColumns!==void 0&&e.setHiddenColumns(r.hiddenColumns),r.columnOrder!==void 0&&e.setColumnOrder(r.columnOrder),r.density!==void 0&&e.setDensity(r.density),r.layoutId!==void 0&&e.setLayoutId(r.layoutId),i.current=!0;let o=()=>{let{ui:e,options:t}=a.current,n=U(new URLSearchParams(window.location.search),t);n.search!==void 0&&e.setSearch(n.search),n.filters!==void 0&&e.setFilters(n.filters),n.sort!==void 0&&e.setSort(n.sort),n.pageSize!==void 0&&e.setPageSize(n.pageSize),n.pagination!==void 0&&e.setPagination(n.pagination),n.viewId!==void 0&&e.setViewId(n.viewId),n.hiddenColumns!==void 0&&e.setHiddenColumns(n.hiddenColumns),n.columnOrder!==void 0&&e.setColumnOrder(n.columnOrder),n.density!==void 0&&e.setDensity(n.density),n.layoutId!==void 0&&e.setLayoutId(n.layoutId)};return window.addEventListener(`popstate`,o),()=>window.removeEventListener(`popstate`,o)},[t]);let o=JSON.stringify([r.search,r.filters,r.sort,r.pagination.page,r.pageSize,r.viewId,r.hiddenColumns,r.columnOrder,r.columnSizes,r.density,r.layoutId]);z.useEffect(()=>{if(!t||typeof window>`u`||!i.current)return;let{ui:e,options:r}=a.current,o=new URLSearchParams(window.location.search);xt(o,{search:e.search,filters:e.filters,sort:e.sort,pagination:e.pagination,pageSize:e.pageSize,viewId:e.viewId,hiddenColumns:e.hiddenColumns,columnOrder:e.columnOrder,density:e.density,layoutId:e.layoutId},r);let s=`${window.location.pathname}?${o.toString()}${window.location.hash}`;n===`push`?window.history.pushState(null,``,s):window.history.replaceState(null,``,s)},[t,n,o])}var Ct=class{key;constructor(e){this.key=`dg:views:${e}`}read(){if(typeof window>`u`)return[];try{let e=window.localStorage.getItem(this.key);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}write(e){if(!(typeof window>`u`))try{window.localStorage.setItem(this.key,JSON.stringify(e))}catch{}}async list(){return this.read()}async get(e){return this.read().find(t=>t.id===e)??null}async save(e){let t=this.read(),n=t.findIndex(t=>t.id===e.id),r=new Date().toISOString(),i={...e,updatedAt:r,createdAt:n>=0?t[n].createdAt:e.createdAt??r};return n>=0?t[n]=i:t.push(i),this.write(t),i}async delete(e){this.write(this.read().filter(t=>t.id!==e))}async setDefault(e){this.write(this.read().map(t=>({...t,isDefault:e!==null&&t.id===e})))}async setFavorite(e,t){this.write(this.read().map(n=>n.id===e?{...n,isFavorite:t}:n))}};function wt({scope:e,storage:t,builtinViews:n}){let r=z.useRef(null);r.current||=t??new Ct(e);let i=r.current,[a,o]=z.useState([]),[s,c]=z.useState(!0),l=z.useCallback(async()=>{c(!0);try{o(await i.list())}finally{c(!1)}},[i]);z.useEffect(()=>{l()},[l]);let u=z.useMemo(()=>(n??[]).map(e=>({...e,isBuiltin:!0})),[n]),d=z.useMemo(()=>{let e=a.toSorted((e,t)=>e.isFavorite===t.isFavorite?e.name.localeCompare(t.name):e.isFavorite?-1:1);return[...u,...e]},[u,a]);return{views:d,defaultView:z.useMemo(()=>d.find(e=>e.isDefault)??null,[d]),loading:s,save:z.useCallback(async e=>{let t=await i.save(e);return await l(),t},[i,l]),remove:z.useCallback(async e=>{await i.delete(e),await l()},[i,l]),setDefault:z.useCallback(async e=>{await i.setDefault(e),await l()},[i,l]),setFavorite:z.useCallback(async(e,t)=>{await i.setFavorite(e,t),await l()},[i,l]),reload:l}}var W=`All`;function Tt({scope:e,storage:t,builtinViews:r,applyDefaultOnMount:i=!0,showShortcut:a=!0}){let s=c(),{views:l,save:d,remove:f,setDefault:p,setFavorite:m}=wt({scope:e,storage:t,builtinViews:r}),[h,g]=z.useState(!1),v=z.useRef(!1),y=l.find(e=>e.id===s.viewId)??null,b=Dt(s,y),{setSearch:x,setFilters:S,setSort:C,setHiddenColumns:w,setColumnOrder:T,setColumnSizes:E,setViewId:D}=s,O=z.useCallback(e=>{x(e.state.search),S(e.state.filters),C(e.state.sort),w(e.state.hiddenColumns??[]),T(e.state.columnOrder??[]),E(e.state.columnSizes??{}),D(e.id||null)},[x,S,C,w,T,E,D]);z.useEffect(()=>{if(!i||v.current)return;let e=l.find(e=>e.isDefault);e&&(v.current=!0,O(e))},[l,i,O]);let ee=()=>{s.setSearch(``),s.setFilters([]),s.setSort([]),s.setHiddenColumns([]),s.setColumnOrder([]),s.setColumnSizes({}),s.setViewId(null)},k=()=>({search:s.search,filters:s.filters,sort:s.sort,hiddenColumns:s.hiddenColumns,columnOrder:s.columnOrder,columnSizes:s.columnSizes}),A=async e=>{let t=new Date().toISOString(),n=await d({id:`view-${Date.now()}`,name:e,state:k(),createdAt:t,updatedAt:t});s.setViewId(n.id)},j=async()=>{!y||y.isBuiltin||await d({...y,state:k(),updatedAt:new Date().toISOString()})};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(we,{children:[(0,R.jsx)(Me,{asChild:!0,children:(0,R.jsxs)(L,{variant:`outline`,size:`sm`,className:`h-7 gap-1.5 px-2 text-xs`,children:[(0,R.jsx)(o,{className:`size-3`}),(0,R.jsx)(n,{className:`max-w-[10rem]`,children:y?.name??W}),b&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(u,{label:`Unsaved changes`,children:(0,R.jsx)(`span`,{"aria-hidden":!0,className:`inline-block size-1.5 rounded-full bg-primary`})}),(0,R.jsx)(`span`,{className:`sr-only`,children:`, unsaved changes`})]}),a&&(0,R.jsx)(Le,{command:_.openViews,fallback:`v`,className:`ms-0.5`}),(0,R.jsx)(Ee,{className:`size-2.5 opacity-60`})]})}),(0,R.jsxs)(Se,{align:`end`,className:`w-56 p-0.5`,children:[(0,R.jsx)(F,{children:(0,R.jsxs)(N,{onClick:ee,className:`h-7 gap-1.5 px-2 py-0 text-xs`,children:[(0,R.jsx)(Oe,{className:I(`size-2.5 shrink-0`,s.viewId?`opacity-0`:`opacity-100`)}),W]})}),l.length>0&&(0,R.jsx)(Ae,{className:`my-0.5`}),l.length>0&&(0,R.jsx)(F,{children:l.map(e=>(0,R.jsx)(Et,{view:e,active:s.viewId===e.id,onSelect:()=>O(e),onSetDefault:()=>p(e.isDefault?null:e.id),onSetFavorite:()=>m(e.id,!e.isFavorite),onDelete:()=>{s.viewId===e.id&&s.setViewId(null),f(e.id)}},e.id))}),(0,R.jsx)(Ae,{className:`my-0.5`}),(0,R.jsxs)(F,{children:[b&&y&&!y.isBuiltin&&(0,R.jsxs)(N,{onClick:()=>void j(),className:`h-7 gap-1.5 px-2 py-0 text-xs`,children:[(0,R.jsx)(et,{className:`size-3`}),`Save changes`]}),(0,R.jsxs)(N,{onClick:()=>g(!0),className:`h-7 gap-1.5 px-2 py-0 text-xs`,children:[(0,R.jsx)(te,{className:`size-3`}),`Save as new view…`]})]})]})]}),(0,R.jsx)(Xe,{open:h,onOpenChange:g,onSave:A})]})}function Et({view:e,active:t,onSelect:r,onSetDefault:i,onSetFavorite:a,onDelete:o}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(N,{onClick:r,className:`group h-7 gap-1.5 px-2 py-0 text-xs`,children:[(0,R.jsx)(Oe,{className:I(`size-2.5 shrink-0`,t?`opacity-100`:`opacity-0`)}),e.isFavorite&&(0,R.jsx)(A,{className:`size-2.5 shrink-0 fill-amber-500 text-amber-500`}),(0,R.jsx)(n,{className:`flex-1`,children:e.name}),e.isDefault&&(0,R.jsx)(`span`,{className:`text-[10px] text-muted-foreground`,children:`default`}),e.isBuiltin&&(0,R.jsx)(`span`,{className:`text-[10px] text-muted-foreground`,children:`built-in`})]}),!e.isBuiltin&&(0,R.jsxs)(`div`,{className:`flex items-center gap-1 px-6 pb-1 text-[10px] text-muted-foreground`,children:[(0,R.jsx)(`button`,{type:`button`,className:`transition-colors hover:text-foreground`,onClick:e=>{e.stopPropagation(),a()},children:e.isFavorite?(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-0.5`,children:[(0,R.jsx)(tt,{className:`size-2.5`}),`Unfavorite`]}):(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-0.5`,children:[(0,R.jsx)(A,{className:`size-2.5`}),`Favorite`]})}),(0,R.jsx)(`span`,{children:`·`}),(0,R.jsx)(`button`,{type:`button`,className:`transition-colors hover:text-foreground`,onClick:e=>{e.stopPropagation(),i()},children:e.isDefault?(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-0.5`,children:[(0,R.jsx)(O,{className:`size-2.5`}),`Unpin`]}):(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-0.5`,children:[(0,R.jsx)(ee,{className:`size-2.5`}),`Pin`]})}),(0,R.jsx)(`span`,{children:`·`}),(0,R.jsx)(`button`,{type:`button`,className:`transition-colors hover:text-destructive`,onClick:e=>{e.stopPropagation(),o()},children:(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-0.5`,children:[(0,R.jsx)(ne,{className:`size-2.5`}),`Delete`]})})]})]})}function Dt(e,t){if(!t)return e.search!==``||e.filters.length>0||e.sort.length>0;let n=t.state.hiddenColumns??[],r=t.state.columnOrder??[],i=t.state.columnSizes??{};return e.search!==t.state.search||!K(e.filters,t.state.filters,kt)||!K(e.sort,t.state.sort,At)||!K(e.hiddenColumns,n,G)||!K(e.columnOrder,r,G)||!Ot(e.columnSizes,i)}function G(e,t){return e===t}function Ot(e,t){let n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(let r of n)if(e[r]!==t[r])return!1;return!0}function K(e,t,n){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(!n(e[r],t[r]))return!1;return!0}function kt(e,t){return e.fieldId===t.fieldId&&e.operator===t.operator&&JSON.stringify(e.value)===JSON.stringify(t.value)}function At(e,t){return e.fieldId===t.fieldId&&e.direction===t.direction}var q=[`Platform`,`Growth`,`Design`,`Infra`,`Data`],J=[`admin`,`editor`,`viewer`],Y=[`active`,`invited`,`paused`],jt=[`free`,`pro`,`enterprise`],Mt=[`San Francisco, CA`,`New York, NY`,`London, UK`,`Berlin, DE`,`Tokyo, JP`,`Sydney, AU`,`Toronto, CA`,`Singapore, SG`],Nt=[`America/Los_Angeles`,`America/New_York`,`Europe/London`,`Europe/Berlin`,`Asia/Tokyo`,`Australia/Sydney`,`America/Toronto`,`Asia/Singapore`],X=[`Grace Bennett`,`Linus Whitfield`,`Maya Chamberlain`,`Nina Holloway`,`Owen Carmichael`,`Petra Ashford`,`Quinn Faulkner`,`Riley Pendleton`,`Sam Thatcher`,`Tara Lockwood`,`Wren Caldwell`,`Beck Donovan`,`Drew Sterling`,`Cora Maxwell`,`Eli Hawthorne`,`Felix Brennan`,`Hazel Garrison`,`Iris Whitaker`,`Jude Pemberton`,`Kira Stanton`],Pt=3600*1e3,Ft=1440*60*1e3;function It(e){return Array.from({length:e},(e,t)=>{let n=Math.floor(t/X.length),r=n>0?`${X[t%X.length]} ${n+1}`:X[t%X.length],i=r.toLowerCase().replace(/\s+/g,`.`),a=i.split(`.`)[0];return{id:`u-${t+1}`,name:r,email:`${i}@kitora.dev`,role:J[t%J.length],status:Y[t%Y.length],team:q[t%q.length],tasks:t*13%47+1,lastActive:new Date(Date.now()-t*Pt*7).toISOString(),plan:jt[t%jt.length],location:Mt[t%Mt.length],timezone:Nt[t%Nt.length],joined:new Date(Date.now()-(200+t*17%700)*Ft).toISOString(),renews:new Date(Date.now()+(t*23%90+1)*Ft).toISOString(),mfa:t%3!=0,github:`@${a}`,slack:`#${q[t%q.length].toLowerCase()}-${a}`,prs:t*7%23+1,tickets:t*11%19,score:t*13%100+1,storage:t*41%950+50}})}var Z=It(73),Lt=e=>J.some(t=>t===e),Rt=e=>Y.some(t=>t===e),zt=g()([{fieldId:`name`,label:`Name`},{fieldId:`team`,label:`Team`},{fieldId:`tasks`,label:`Open tasks`},{fieldId:`lastActive`,label:`Last active`},{fieldId:`plan`,label:`Plan`},{fieldId:`location`,label:`Location`},{fieldId:`joined`,label:`Joined`},{fieldId:`prs`,label:`PRs`},{fieldId:`tickets`,label:`Tickets`},{fieldId:`score`,label:`Score`},{fieldId:`storage`,label:`Storage`}]),Bt=m()([{id:`role`,label:`Role`,type:`select`,group:`User`,options:[{value:`admin`,label:`Admin`},{value:`editor`,label:`Editor`},{value:`viewer`,label:`Viewer`}],toWhere:e=>({role:e.value})},{id:`status`,label:`Status`,type:`multi-select`,group:`User`,options:[{value:`active`,label:`Active`},{value:`invited`,label:`Invited`},{value:`paused`,label:`Paused`}],toWhere:e=>({status:e.value})},{id:`team`,label:`Team`,type:`select`,group:`User`,options:[{value:`Platform`,label:`Platform`},{value:`Growth`,label:`Growth`},{value:`Design`,label:`Design`},{value:`Infra`,label:`Infra`},{value:`Data`,label:`Data`}],toWhere:e=>({team:e.value})},{id:`tasks`,label:`Open tasks`,type:`number`,group:`Activity`,toWhere:e=>({tasks:e.value})},{id:`lastActive`,label:`Last active`,type:`date-range`,group:`Activity`,toWhere:e=>({lastActive:e.value})},{id:`plan`,label:`Plan`,type:`multi-select`,group:`Account`,options:[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`enterprise`,label:`Enterprise`}],toWhere:e=>({plan:e.value})},{id:`joined`,label:`Joined`,type:`date-range`,group:`Account`,toWhere:e=>({joined:e.value})},{id:`renews`,label:`Renews`,type:`date`,group:`Account`,toWhere:e=>({renews:e.operator===`eq`?S(e.value):e.value})}]),Vt=e=>e.split(` `).map(e=>e[0]).join(``).toUpperCase().slice(0,2),Ht=new Intl.DateTimeFormat(void 0,{month:`short`,day:`numeric`}),Q=e=>Ht.format(new Date(e)),Ut={active:`bg-emerald-500/10 text-[color:var(--dk-chip-ink,var(--color-emerald-800))] dark:text-[color:var(--dk-chip-ink,var(--color-emerald-300))]`,invited:`bg-amber-500/10 text-[color:var(--dk-chip-ink,var(--color-amber-700))] dark:text-[color:var(--dk-chip-ink,var(--color-amber-300))]`,paused:`bg-muted text-muted-foreground`},$=h()([{id:`name`,header:`User`,cell:e=>(0,R.jsxs)(`div`,{className:`flex items-center gap-2.5`,children:[(0,R.jsx)(i,{className:`size-7`,children:(0,R.jsx)(r,{className:`text-[10px]`,children:Vt(e.name)})}),(0,R.jsxs)(`div`,{className:`flex flex-col`,children:[(0,R.jsx)(`span`,{className:`font-medium`,children:e.name}),(0,R.jsx)(`span`,{className:`font-mono text-[10.5px] text-muted-foreground`,children:e.email})]})]}),size:240,meta:{sortFieldId:`name`,label:`User`,pin:`start`,aggregate:`count`,searchable:!0}},{id:`role`,header:`Role`,cell:e=>(0,R.jsx)(Pe,{variant:`outline`,className:`font-mono text-[10px] uppercase`,children:e.role}),size:96,meta:{filterFieldId:`role`,edit:{type:`select`,options:[{value:`admin`,label:`Admin`},{value:`editor`,label:`Editor`},{value:`viewer`,label:`Viewer`}],patch:e=>Lt(e)?{role:e}:{}}}},{id:`status`,header:`Status`,cell:e=>(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${Ut[e.status]}`,children:[(0,R.jsx)(`span`,{className:`size-1.5 rounded-full bg-current`}),e.status]}),size:110,meta:{filterFieldId:`status`,groupable:!0}},{id:`team`,header:`Team`,cell:e=>(0,R.jsx)(`span`,{className:`text-muted-foreground`,children:e.team}),size:110,meta:{sortFieldId:`team`,filterFieldId:`team`,aggregate:`countDistinct`,searchable:!0,label:`Team`}},{id:`tasks`,header:`Open tasks`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono tabular-nums`,children:e.tasks}),size:110,meta:{sortFieldId:`tasks`,filterFieldId:`tasks`,align:`end`,aggregate:`sum`}},{id:`plan`,header:`Plan`,cell:e=>(0,R.jsx)(Pe,{variant:e.plan===`enterprise`?`default`:`outline`,className:`font-mono text-[10px] uppercase`,children:e.plan}),size:110,meta:{sortFieldId:`plan`,filterFieldId:`plan`}},{id:`location`,header:`Location`,cell:e=>(0,R.jsx)(`span`,{className:`text-muted-foreground`,children:e.location}),size:170,meta:{sortFieldId:`location`}},{id:`timezone`,header:`Timezone`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono text-[11.5px] text-muted-foreground`,children:e.timezone}),size:180},{id:`joined`,header:`Joined`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono text-muted-foreground`,children:Q(e.joined)}),size:120,meta:{sortFieldId:`joined`,filterFieldId:`joined`}},{id:`mfa`,header:`MFA`,cell:e=>e.mfa?(0,R.jsx)(`span`,{className:`inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400`,children:`●`}):(0,R.jsx)(`span`,{className:`font-mono text-[11px] text-muted-foreground/60`,children:`○`}),size:70,meta:{align:`center`}},{id:`github`,header:`GitHub`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono text-[11.5px] text-muted-foreground`,children:e.github}),size:140},{id:`slack`,header:`Slack`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono text-[11.5px] text-muted-foreground`,children:e.slack}),size:200},{id:`prs`,header:`PRs`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono tabular-nums`,children:e.prs}),size:80,meta:{sortFieldId:`prs`,align:`end`,aggregate:`sum`}},{id:`tickets`,header:`Tickets`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono tabular-nums`,children:e.tickets}),size:90,meta:{sortFieldId:`tickets`,align:`end`,aggregate:`sum`}},{id:`score`,header:`Score`,cell:e=>(0,R.jsx)(`span`,{className:I(`font-mono font-medium tabular-nums`,e.score>=80?`text-emerald-700 dark:text-emerald-400`:e.score>=50?`text-amber-700 dark:text-amber-400`:`text-rose-700 dark:text-rose-400`),children:e.score}),size:90,meta:{sortFieldId:`score`,align:`end`,aggregate:`avg`}},{id:`storage`,header:`Storage`,cell:e=>(0,R.jsxs)(`span`,{className:`font-mono tabular-nums text-muted-foreground`,children:[e.storage,` MB`]}),size:110,meta:{sortFieldId:`storage`,align:`end`,aggregate:`sum`}},{id:`lastActive`,header:`Last active`,cell:e=>(0,R.jsx)(`span`,{className:`font-mono text-muted-foreground`,children:Q(e.lastActive)}),size:120,meta:{sortFieldId:`lastActive`,filterFieldId:`lastActive`,pin:`end`}}]);function Wt(){return(0,R.jsx)(p,{defaultPageSize:20,children:(0,R.jsx)(v,{adapter:(0,z.useMemo)(()=>f({initial:Z,sortOptions:zt,filterFields:Bt,search:{placeholder:`Search users…`,toWhere:e=>({_q:e})},searchKeys:[`name`,`email`,`team`],latencyMs:0,getChildren:e=>new Promise(t=>{setTimeout(()=>{let n=Z.filter(t=>t.team===e.team&&t.id!==e.id),r=Z.findIndex(t=>t.id===e.id);t(n.filter(e=>Z.indexOf(e)>r).slice(0,2))},200)}),hasChildren:e=>{let t=Z.findIndex(t=>t.id===e.id);return Z.some((n,r)=>r>t&&n.team===e.team&&n.id!==e.id)}}),[]),children:(0,R.jsx)(Kt,{})})})}var Gt=[Ve({headlineColumnId:`name`,bodyColumnIds:[`role`,`status`,`team`,`tasks`,`lastActive`]}),He({headlineColumnId:`name`,subheadColumnId:`team`,groupBy:e=>e.status,patchFor:e=>Rt(e)?{status:e}:{},columns:[{key:`active`,label:`Active`,accent:`bg-emerald-500/10 text-[color:var(--dk-chip-ink,var(--color-emerald-800))] dark:text-[color:var(--dk-chip-ink,var(--color-emerald-300))]`},{key:`invited`,label:`Invited`,accent:`bg-amber-500/10 text-[color:var(--dk-chip-ink,var(--color-amber-700))] dark:text-[color:var(--dk-chip-ink,var(--color-amber-300))]`},{key:`paused`,label:`Paused`}]})];function Kt(){let{setDetailRowId:e,selectedIds:n,setSelectedIds:r}=c(),[i]=(0,z.useState)(()=>je());St({namespace:`users`});let o=(0,z.useRef)(null),[s,l]=(0,z.useState)(null);return Ge({enabled:!0,hostRef:o,onChange:l,onSelect:(e,t)=>{r(n=>t.additive?Array.from(new Set([...n,...e])):e)}}),y({enabled:!0,onLongPress:e=>{r(t=>t.includes(e)?t:[...t,e])}}),Ke({hostRef:o,onClear:()=>r([]),onSelectAll:()=>{let e=o.current?.querySelectorAll(`[data-row-id]`);if(!e)return;let t=[];e.forEach(e=>{let n=e.dataset.rowId;n&&t.push(n)}),r(t)}}),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(ut,{}),(0,R.jsx)(t,{toaster:i}),(0,R.jsxs)(`div`,{ref:o,children:[s?(0,R.jsx)(`div`,{"aria-hidden":!0,className:`pointer-events-none fixed z-50 rounded-sm border-2 border-primary bg-primary/10`,style:{left:s.left,top:s.top,width:s.width,height:s.height}}):null,(0,R.jsx)(`div`,{className:`mt-4 rounded-lg border border-border bg-surface-1 p-2`,children:(0,R.jsx)(Ye,{rightSlot:(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1`,children:[(0,R.jsx)(Re,{columns:$}),(0,R.jsx)(a,{options:zt}),(0,R.jsx)(Je,{columns:$}),(0,R.jsx)(Tt,{scope:`examples:datagrid`}),(0,R.jsx)(Ue,{fields:[[`Name`,e=>e.name],[`Email`,e=>e.email],[`Role`,e=>e.role],[`Status`,e=>e.status],[`Team`,e=>e.team],[`Open tasks`,e=>e.tasks],[`Last active`,e=>e.lastActive]],formats:[`csv`,`json`,`markdown`],filename:()=>`users-${new Date().toISOString().slice(0,10)}`}),(0,R.jsx)(nt,{layouts:Gt}),(0,R.jsx)(ze,{}),(0,R.jsx)(Qe,{columns:$}),(0,R.jsx)(We,{})]})})}),(0,R.jsxs)(`div`,{className:`mt-3`,children:[(0,R.jsx)(Be,{columns:$,layouts:Gt,leftActions:e=>[{label:`View`,icon:T,tooltip:`View user`,onAction:()=>{i.info(`View ${e.name}`)}}],rightActions:e=>[{label:`Send invite`,icon:k,tooltip:`Send invite`,onAction:()=>{i.success(`Invite sent to ${e.email}`)}}],onEditRow:e=>{i.info(`Edit ${e.name}`)},rowLabel:e=>e.name,rowAccent:e=>e.status===`paused`?`warn`:e.status===`invited`?`success`:void 0,onRowClick:t=>e(t.id)}),(0,R.jsx)(Ze,{})]}),(0,R.jsx)(qe,{}),(0,R.jsx)(ot,{columns:$}),(0,R.jsx)(ft,{}),(0,R.jsx)(it,{title:e=>e.name,description:e=>(0,R.jsxs)(`span`,{className:`font-mono`,children:[e.email,` · `,e.role,` · `,e.team]}),body:e=>(0,R.jsxs)(`dl`,{className:`grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2.5 py-4 text-[13px]`,children:[(0,R.jsx)(`dt`,{className:`text-muted-foreground`,children:`Status`}),(0,R.jsx)(`dd`,{className:`font-mono`,children:e.status}),(0,R.jsx)(`dt`,{className:`text-muted-foreground`,children:`Open tasks`}),(0,R.jsx)(`dd`,{className:`font-mono tabular-nums`,children:e.tasks}),(0,R.jsx)(`dt`,{className:`text-muted-foreground`,children:`Last active`}),(0,R.jsx)(`dd`,{className:`font-mono`,children:Q(e.lastActive)}),(0,R.jsx)(`dt`,{className:`text-muted-foreground`,children:`Email`}),(0,R.jsx)(`dd`,{className:`font-mono`,children:e.email})]}),footer:e=>(0,R.jsx)(L,{variant:`outline`,size:`sm`,asChild:!0,children:(0,R.jsx)(`a`,{href:`mailto:${e.email}`,children:`Send email`})})})]})]})}var qt=`import { useMemo, useRef, useState } from "react"
import { Eye, Send } from "lucide-react"
import { createToaster } from "@kitora/feedback/react"
import { Toaster } from "@kitora/feedback/ui"
import { Avatar, AvatarFallback } from "@kitora/ui/avatar"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"
import { cn } from "@kitora/ui/utils"
import { DataGridBulkActions, DataGridBulkEditPopover, DataGridColumnVisibility, DataGridDensityToggle, DataGridDetailDrawer, DataGridExportButton, DataGridFilterBar, DataGridGroupBy, DataGridLayoutSwitcher, DataGridShortcuts, DataGridShortcutsHelp, DataGridPagination, DataGridProvider, DataGridSearchColumns, DataGridSelectionIndicator, DataGridSort, DataGridUIProvider, DataGridView, DataGridViewSelector, cardsLayout, kanbanLayout, createInMemoryAdapter, useDataGridLongPress, useDataGridRubberBand, useDataGridSelectionShortcuts, useDataGridUI, useDataGridUrlSync, defineColumns, defineFilterFields, defineSortOptions, dayBounds, type ActionItem, type DataGridAdapter } from "@kitora/datagrid"

// Sample data: swap createInMemoryAdapter for your REST / GraphQL adapter and drop this block.
interface User {
  id: string
  name: string
  email: string
  role: (typeof ROLES)[number]
  status: (typeof STATUSES)[number]
  team: string
  tasks: number
  lastActive: string
  plan: (typeof PLANS)[number]
  location: string
  timezone: string
  joined: string
  /** Next plan renewal (ISO timestamp); only the single-date "Renews" filter reads it. */
  renews: string
  mfa: boolean
  github: string
  slack: string
  prs: number
  tickets: number
  score: number
  storage: number
}

const TEAMS = ["Platform", "Growth", "Design", "Infra", "Data"]
const ROLES = ["admin", "editor", "viewer"] as const
const STATUSES = ["active", "invited", "paused"] as const
const PLANS = ["free", "pro", "enterprise"] as const
const LOCATIONS = ["San Francisco, CA", "New York, NY", "London, UK", "Berlin, DE", "Tokyo, JP", "Sydney, AU", "Toronto, CA", "Singapore, SG"]
const TIMEZONES = ["America/Los_Angeles", "America/New_York", "Europe/London", "Europe/Berlin", "Asia/Tokyo", "Australia/Sydney", "America/Toronto", "Asia/Singapore"]
const NAMES = ["Grace Bennett", "Linus Whitfield", "Maya Chamberlain", "Nina Holloway", "Owen Carmichael", "Petra Ashford", "Quinn Faulkner", "Riley Pendleton", "Sam Thatcher", "Tara Lockwood", "Wren Caldwell", "Beck Donovan", "Drew Sterling", "Cora Maxwell", "Eli Hawthorne", "Felix Brennan", "Hazel Garrison", "Iris Whitaker", "Jude Pemberton", "Kira Stanton"]
const HOUR = 60 * 60 * 1000
const DAY = 24 * 60 * 60 * 1000

/** Deterministic sample users: the same count always gives the same rows. */
function makeUsers(count: number): User[] {
  return Array.from({ length: count }, (_, i) => {
    const round = Math.floor(i / NAMES.length)
    const name = round > 0 ? \`\${NAMES[i % NAMES.length]} \${round + 1}\` : NAMES[i % NAMES.length]
    const handle = name.toLowerCase().replace(/\\s+/g, ".")
    const first = handle.split(".")[0]
    return {
      id: \`u-\${i + 1}\`,
      name,
      email: \`\${handle}@kitora.dev\`,
      role: ROLES[i % ROLES.length],
      status: STATUSES[i % STATUSES.length],
      team: TEAMS[i % TEAMS.length],
      tasks: ((i * 13) % 47) + 1,
      lastActive: new Date(Date.now() - i * HOUR * 7).toISOString(),
      plan: PLANS[i % PLANS.length],
      location: LOCATIONS[i % LOCATIONS.length],
      timezone: TIMEZONES[i % TIMEZONES.length],
      joined: new Date(Date.now() - (200 + ((i * 17) % 700)) * DAY).toISOString(),
      renews: new Date(Date.now() + (((i * 23) % 90) + 1) * DAY).toISOString(),
      mfa: i % 3 !== 0,
      github: \`@\${first}\`,
      slack: \`#\${TEAMS[i % TEAMS.length].toLowerCase()}-\${first}\`,
      prs: ((i * 7) % 23) + 1,
      tickets: (i * 11) % 19,
      score: ((i * 13) % 100) + 1,
      storage: ((i * 41) % 950) + 50,
    }
  })
}

const seedRows = makeUsers(73)

/** The role column's \`patch\` guard: is the picked value one of \`User['role']\`? */
const isRole = (value: unknown): value is User['role'] =>
  ROLES.some((role) => role === value)

/** The kanban's \`patchFor\` guard: is the column key one of \`User['status']\`? */
const isStatus = (value: unknown): value is User['status'] =>
  STATUSES.some((status) => status === value)

const sortOptions = defineSortOptions()([
  { fieldId: 'name', label: 'Name' },
  { fieldId: 'team', label: 'Team' },
  { fieldId: 'tasks', label: 'Open tasks' },
  { fieldId: 'lastActive', label: 'Last active' },
  { fieldId: 'plan', label: 'Plan' },
  { fieldId: 'location', label: 'Location' },
  { fieldId: 'joined', label: 'Joined' },
  { fieldId: 'prs', label: 'PRs' },
  { fieldId: 'tickets', label: 'Tickets' },
  { fieldId: 'score', label: 'Score' },
  { fieldId: 'storage', label: 'Storage' },
])

/* Filter fields — \`toWhere\` builds a Partial<TWhere>; the in-memory adapter
 * still applies row matching via the FilterCondition itself, but real
 * adapters can read \`where\` from \`query.where\`. */
const filterFields = defineFilterFields()([
  {
    id: 'role',
    label: 'Role',
    type: 'select',
    group: 'User',
    options: [
      { value: 'admin', label: 'Admin' },
      { value: 'editor', label: 'Editor' },
      { value: 'viewer', label: 'Viewer' },
    ],
    toWhere: (cond) => ({ role: cond.value }),
  },
  {
    id: 'status',
    label: 'Status',
    type: 'multi-select',
    group: 'User',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'invited', label: 'Invited' },
      { value: 'paused', label: 'Paused' },
    ],
    toWhere: (cond) => ({ status: cond.value }),
  },
  {
    id: 'team',
    label: 'Team',
    type: 'select',
    group: 'User',
    options: [
      { value: 'Platform', label: 'Platform' },
      { value: 'Growth', label: 'Growth' },
      { value: 'Design', label: 'Design' },
      { value: 'Infra', label: 'Infra' },
      { value: 'Data', label: 'Data' },
    ],
    toWhere: (cond) => ({ team: cond.value }),
  },
  {
    id: 'tasks',
    label: 'Open tasks',
    type: 'number',
    group: 'Activity',
    toWhere: (cond) => ({ tasks: cond.value }),
  },
  {
    id: 'lastActive',
    label: 'Last active',
    type: 'date-range',
    group: 'Activity',
    toWhere: (cond) => ({ lastActive: cond.value }),
  },
  {
    id: 'plan',
    label: 'Plan',
    type: 'multi-select',
    group: 'Account',
    options: [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
      { value: 'enterprise', label: 'Enterprise' },
    ],
    toWhere: (cond) => ({ plan: cond.value }),
  },
  {
    id: 'joined',
    label: 'Joined',
    type: 'date-range',
    group: 'Account',
    toWhere: (cond) => ({ joined: cond.value }),
  },
  {
    id: 'renews',
    label: 'Renews',
    type: 'date',
    group: 'Account',
    // Single-day filter: the value is that day's local midnight as an ISO timestamp, so the
    // after / before operators compare cleanly with the ISO \`renews\` strings. "is" means the
    // whole day, so it sends that day's inclusive range instead of the midnight instant.
    toWhere: (cond) => ({ renews: cond.operator === 'eq' ? dayBounds(cond.value) : cond.value }),
  },
])

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

/* One formatter for every cell (toLocaleDateString with options builds a new one per call). */
const shortDate = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
})
const fmtDate = (iso: string) => shortDate.format(new Date(iso))

// Tinted status pills read the design language's chip ink (\`chip.toneText\`), as the display kit's pills do: under Kitora's
// language it is unset and the tint's own dark text shows; under Retro and Terminal the pill text takes the text colour.
const STATUS_COLORS: Record<User['status'], string> = {
  active: 'bg-emerald-500/10 text-[color:var(--dk-chip-ink,var(--color-emerald-800))] dark:text-[color:var(--dk-chip-ink,var(--color-emerald-300))]',
  invited: 'bg-amber-500/10 text-[color:var(--dk-chip-ink,var(--color-amber-700))] dark:text-[color:var(--dk-chip-ink,var(--color-amber-300))]',
  paused: 'bg-muted text-muted-foreground',
}

const columns = defineColumns<User>()([
  {
    id: 'name',
    header: 'User',
    cell: (row) => (
      <div className="flex items-center gap-2.5">
        <Avatar className="size-7">
          <AvatarFallback className="text-[10px]">{initials(row.name)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium">{row.name}</span>
          <span className="font-mono text-[10.5px] text-muted-foreground">{row.email}</span>
        </div>
      </div>
    ),
    size: 240,
    meta: {
      sortFieldId: 'name',
      label: 'User',
      pin: 'start',
      aggregate: 'count',
      searchable: true,
    },
  },
  {
    id: 'role',
    header: 'Role',
    cell: (row) => (
      <Badge variant="outline" className="font-mono text-[10px] uppercase">
        {row.role}
      </Badge>
    ),
    size: 96,
    meta: {
      filterFieldId: 'role',
      /* Double-click the cell → the list opens → choosing (click, or
       * arrows and Enter) commits via \`mutators.updateRow\`; Escape
       * cancels. Hides automatically when the adapter doesn't implement
       * \`updateRow\`. */
      edit: {
        type: 'select',
        options: [
          { value: 'admin', label: 'Admin' },
          { value: 'editor', label: 'Editor' },
          { value: 'viewer', label: 'Viewer' },
        ],
        /* Narrow the picked string to the \`role\` union; anything else
         * patches nothing. */
        patch: (value) => (isRole(value) ? { role: value } : {}),
      },
    },
  },
  {
    id: 'status',
    header: 'Status',
    cell: (row) => (
      <span
        className={\`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase \${STATUS_COLORS[row.status]}\`}
      >
        <span className="size-1.5 rounded-full bg-current" />
        {row.status}
      </span>
    ),
    size: 110,
    meta: { filterFieldId: 'status', groupable: true },
  },
  {
    id: 'team',
    header: 'Team',
    cell: (row) => <span className="text-muted-foreground">{row.team}</span>,
    size: 110,
    meta: {
      sortFieldId: 'team',
      filterFieldId: 'team',
      aggregate: 'countDistinct',
      searchable: true,
      label: 'Team',
    },
  },
  {
    id: 'tasks',
    header: 'Open tasks',
    cell: (row) => (
      <span className="font-mono tabular-nums">{row.tasks}</span>
    ),
    size: 110,
    meta: {
      sortFieldId: 'tasks',
      filterFieldId: 'tasks',
      align: 'end',
      aggregate: 'sum',
    },
  },
  {
    id: 'plan',
    header: 'Plan',
    cell: (row) => (
      <Badge
        variant={row.plan === 'enterprise' ? 'default' : 'outline'}
        className="font-mono text-[10px] uppercase"
      >
        {row.plan}
      </Badge>
    ),
    size: 110,
    meta: { sortFieldId: 'plan', filterFieldId: 'plan' },
  },
  {
    id: 'location',
    header: 'Location',
    cell: (row) => (
      <span className="text-muted-foreground">{row.location}</span>
    ),
    size: 170,
    meta: { sortFieldId: 'location' },
  },
  {
    id: 'timezone',
    header: 'Timezone',
    cell: (row) => (
      <span className="font-mono text-[11.5px] text-muted-foreground">
        {row.timezone}
      </span>
    ),
    size: 180,
  },
  {
    id: 'joined',
    header: 'Joined',
    cell: (row) => (
      <span className="font-mono text-muted-foreground">{fmtDate(row.joined)}</span>
    ),
    size: 120,
    meta: { sortFieldId: 'joined', filterFieldId: 'joined' },
  },
  {
    id: 'mfa',
    header: 'MFA',
    cell: (row) =>
      row.mfa ? (
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
          ●
        </span>
      ) : (
        <span className="font-mono text-[11px] text-muted-foreground/60">○</span>
      ),
    size: 70,
    meta: { align: 'center' },
  },
  {
    id: 'github',
    header: 'GitHub',
    cell: (row) => (
      <span className="font-mono text-[11.5px] text-muted-foreground">
        {row.github}
      </span>
    ),
    size: 140,
  },
  {
    id: 'slack',
    header: 'Slack',
    cell: (row) => (
      <span className="font-mono text-[11.5px] text-muted-foreground">
        {row.slack}
      </span>
    ),
    size: 200,
  },
  {
    id: 'prs',
    header: 'PRs',
    cell: (row) => (
      <span className="font-mono tabular-nums">{row.prs}</span>
    ),
    size: 80,
    meta: { sortFieldId: 'prs', align: 'end', aggregate: 'sum' },
  },
  {
    id: 'tickets',
    header: 'Tickets',
    cell: (row) => (
      <span className="font-mono tabular-nums">{row.tickets}</span>
    ),
    size: 90,
    meta: { sortFieldId: 'tickets', align: 'end', aggregate: 'sum' },
  },
  {
    id: 'score',
    header: 'Score',
    cell: (row) => {
      const tone =
        row.score >= 80
          ? 'text-emerald-700 dark:text-emerald-400'
          : row.score >= 50
            ? 'text-amber-700 dark:text-amber-400'
            : 'text-rose-700 dark:text-rose-400'
      return (
        <span className={cn('font-mono font-medium tabular-nums', tone)}>
          {row.score}
        </span>
      )
    },
    size: 90,
    meta: { sortFieldId: 'score', align: 'end', aggregate: 'avg' },
  },
  {
    id: 'storage',
    header: 'Storage',
    cell: (row) => (
      <span className="font-mono tabular-nums text-muted-foreground">
        {row.storage} MB
      </span>
    ),
    size: 110,
    meta: { sortFieldId: 'storage', align: 'end', aggregate: 'sum' },
  },
  {
    id: 'lastActive',
    header: 'Last active',
    cell: (row) => (
      <span className="font-mono text-muted-foreground">
        {fmtDate(row.lastActive)}
      </span>
    ),
    size: 120,
    meta: {
      sortFieldId: 'lastActive',
      filterFieldId: 'lastActive',
      pin: 'end',
    },
  },
])

export function UsersGrid() {
  const adapter = useMemo<DataGridAdapter<User>>(
    () =>
      createInMemoryAdapter<User>({
        initial: seedRows,
        sortOptions,
        filterFields,
        search: {
          placeholder: 'Search users…',
          toWhere: (q) => ({ _q: q }),
        },
        searchKeys: ['name', 'email', 'team'],
        latencyMs: 0,
        /* Tree expansion — synthetic: each user "manages" the next two
         * users on the same team. Adapter fakes a 200ms network hit so
         * the expand chevron flashes a loading dot. */
        getChildren: (parent) =>
          new Promise<User[]>((res) => {
            setTimeout(() => {
              const sameTeam = seedRows.filter(
                (r) => r.team === parent.team && r.id !== parent.id,
              )
              const idx = seedRows.findIndex((r) => r.id === parent.id)
              res(
                sameTeam
                  .filter((r) => seedRows.indexOf(r) > idx)
                  .slice(0, 2),
              )
            }, 200)
          }),
        /* Hide the chevron up-front for rows we know are leaves —
         * mirrors the same logic as \`getChildren\` but synchronously. */
        hasChildren: (row) => {
          const idx = seedRows.findIndex((r) => r.id === row.id)
          return seedRows.some(
            (r, i) => i > idx && r.team === row.team && r.id !== row.id,
          )
        },
      }),
    [],
  )

  // No \`defaultSort\` — manual row reorder requires the result set to stay
  // in source order. An active sort would re-impose its ordering on each
  // refresh and erase the user's drag, so the drag handle auto-disables
  // (with a tooltip) when sort is active.
  return (
    <DataGridUIProvider defaultPageSize={20}>
      <DataGridProvider adapter={adapter}>
        <UsersGridContent />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}

const layouts = [
  cardsLayout<User>({
    headlineColumnId: 'name',
    bodyColumnIds: ['role', 'status', 'team', 'tasks', 'lastActive'],
  }),
  kanbanLayout<User>({
    headlineColumnId: 'name',
    subheadColumnId: 'team',
    groupBy: (row) => row.status,
    patchFor: (key): Partial<User> => (isStatus(key) ? { status: key } : {}),
    columns: [
      { key: 'active', label: 'Active', accent: 'bg-emerald-500/10 text-[color:var(--dk-chip-ink,var(--color-emerald-800))] dark:text-[color:var(--dk-chip-ink,var(--color-emerald-300))]' },
      { key: 'invited', label: 'Invited', accent: 'bg-amber-500/10 text-[color:var(--dk-chip-ink,var(--color-amber-700))] dark:text-[color:var(--dk-chip-ink,var(--color-amber-300))]' },
      { key: 'paused', label: 'Paused' },
    ],
  }),
]

function UsersGridContent() {
  const { setDetailRowId, selectedIds, setSelectedIds } = useDataGridUI()
  // a toaster of the demo's own, so its toasts draw without an app-wide <Toaster />
  const [toast] = useState(() => createToaster())
  useDataGridUrlSync({ namespace: 'users' })

  /* Layout-agnostic selection extras — same hooks that power the
   * MediaGrid demo. Rubber-band marquee + touch long-press + global
   * ⌘A / Esc shortcuts, all wired to the table view here. Each table
   * row carries \`data-row-id\` so the default selector works without
   * extra config. */
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [marquee, setMarquee] = useState<DOMRect | null>(null)

  useDataGridRubberBand({
    enabled: true,
    hostRef,
    onChange: setMarquee,
    onSelect: (ids, opts) => {
      setSelectedIds((prev) =>
        opts.additive
          ? Array.from(new Set([...prev, ...ids]))
          : ids,
      )
    },
  })

  useDataGridLongPress({
    enabled: true,
    onLongPress: (rowId) => {
      setSelectedIds((prev) =>
        prev.includes(rowId) ? prev : [...prev, rowId],
      )
    },
  })

  useDataGridSelectionShortcuts({
    hostRef,
    onClear: () => setSelectedIds([]),
    /* Select-all = every visible row on the current page. Table view
     * already has a header checkbox; this just adds the keyboard route. */
    onSelectAll: () => {
      const rows = hostRef.current?.querySelectorAll<HTMLElement>(
        '[data-row-id]',
      )
      if (!rows) return
      const ids: string[] = []
      rows.forEach((r) => {
        const id = r.dataset.rowId
        if (id) ids.push(id)
      })
      setSelectedIds(ids)
    },
  })

  void selectedIds /* keep for future telemetry hook */

  return (
    <>
      <DataGridShortcuts />
      <Toaster toaster={toast} />
      <div ref={hostRef}>

          {marquee ? (
            <div
              aria-hidden
              className="pointer-events-none fixed z-50 rounded-sm border-2 border-primary bg-primary/10"
              style={{
                left: marquee.left,
                top: marquee.top,
                width: marquee.width,
                height: marquee.height,
              }}
            />
          ) : null}

          <div className="mt-4 rounded-lg border border-border bg-surface-1 p-2">
            <DataGridFilterBar
              rightSlot={
                <div className="flex flex-wrap items-center gap-1">
                  <DataGridSearchColumns columns={columns} />
                  <DataGridSort options={sortOptions} />
                  <DataGridGroupBy columns={columns} />
                  <DataGridViewSelector scope="examples:datagrid" />
                  <DataGridExportButton<User>
                    fields={[
                      ['Name', (r) => r.name],
                      ['Email', (r) => r.email],
                      ['Role', (r) => r.role],
                      ['Status', (r) => r.status],
                      ['Team', (r) => r.team],
                      ['Open tasks', (r) => r.tasks],
                      ['Last active', (r) => r.lastActive],
                    ]}
                    formats={['csv', 'json', 'markdown']}
                    filename={() =>
                      \`users-\${new Date().toISOString().slice(0, 10)}\`
                    }
                  />
                  <DataGridLayoutSwitcher layouts={layouts} />
                  <DataGridDensityToggle />
                  <DataGridColumnVisibility columns={columns} />
                  <DataGridSelectionIndicator />
                </div>
              }
            />
          </div>

          <div className="mt-3">
            <DataGridView
              columns={columns}
              layouts={layouts}
              leftActions={(row): ActionItem[] => [
                {
                  label: 'View',
                  icon: Eye,
                  tooltip: 'View user',
                  onAction: () => {
                    toast.info(\`View \${row.name}\`)
                  },
                },
              ]}
              rightActions={(row): ActionItem[] => [
                {
                  label: 'Send invite',
                  icon: Send,
                  tooltip: 'Send invite',
                  onAction: () => {
                    toast.success(\`Invite sent to \${row.email}\`)
                  },
                },
              ]}
              onEditRow={(row) => {
                toast.info(\`Edit \${row.name}\`)
              }}
              rowLabel={(row) => row.name}
              rowAccent={(row) =>
                row.status === 'paused'
                  ? 'warn'
                  : row.status === 'invited'
                    ? 'success'
                    : undefined
              }
              onRowClick={(row) => setDetailRowId(row.id)}
            />
            <DataGridPagination />
          </div>

          <DataGridBulkActions />
          <DataGridBulkEditPopover<User> columns={columns} />
          <DataGridShortcutsHelp />
          <DataGridDetailDrawer<User>
            title={(r) => r.name}
            description={(r) => (
              <span className="font-mono">
                {r.email} · {r.role} · {r.team}
              </span>
            )}
            body={(r) => (
              <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2.5 py-4 text-[13px]">
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-mono">{r.status}</dd>
                <dt className="text-muted-foreground">Open tasks</dt>
                <dd className="font-mono tabular-nums">{r.tasks}</dd>
                <dt className="text-muted-foreground">Last active</dt>
                <dd className="font-mono">{fmtDate(r.lastActive)}</dd>
                <dt className="text-muted-foreground">Email</dt>
                <dd className="font-mono">{r.email}</dd>
              </dl>
            )}
            footer={(r) => (
              <Button variant="outline" size="sm" asChild>
                <a href={\`mailto:\${r.email}\`}>Send email</a>
              </Button>
            )}
          />
        </div>
    </>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(qt,()=>Te(()=>import(`./demos-D-9-_o-v.js`),[]));function Jt(){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(E,{title:`Cursor`,children:[`Cursor-paginated baseline — search, sort, density, column visibility, bulk actions, saved views, layout switcher (table / cards / kanban). Pagination via `,(0,R.jsx)(`code`,{className:`rounded bg-muted px-1 py-0.5 font-mono text-[11px]`,children:`pageInfo.endCursor`}),`.`,(0,R.jsx)(`br`,{}),(0,R.jsx)(`span`,{className:`text-foreground`,children:`Plus rubber-band (drag empty area / Cmd-drag a row), touch long-press, ⌘A select-all, Esc clear — all from the layout-agnostic selection hooks.`})]}),(0,R.jsx)($e,{n:1,title:`Users grid, every feature on`,blurb:`Search, filters, multi-sort, group-by, saved views, export, table / cards / kanban layouts, density, column visibility, row actions, bulk edit, tree rows, detail drawer and URL sync, over one in-memory adapter.`,code:qt,children:(0,R.jsx)(Wt,{})})]})}export{Jt as component};