import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{Kc as n,Nc as r,Xc as i,ci as a,wi as o}from"./index-CHmuHawV.js";import{t as s}from"./badge-CiWiceQm.js";import{t as c}from"./search-input-DGlcPzuf.js";import{t as l}from"./native-select-BClYM0nO.js";var u=t(i(),1),d=n(),f={search:`Search {count} items`,searchName:`Search the items`,select:`Choose an item`,noMatch:`No item matches “{query}”.`};function p(e,t,n,r=`overview`){if(n&&t===`all`)return`all`;if(t!==void 0&&e.some(e=>e.id===t))return t;let i=e.find(e=>e.attention);return i?i.id:n&&r===`overview`?`all`:e[0]?.id??(n?`all`:void 0)}function m(e,t){let n=t.trim().toLowerCase();return n?[e.label,e.description??``,e.keywords??``].join(` `).toLowerCase().includes(n):!0}function h({items:e,value:t,defaultValue:n,onValueChange:r,children:i,heading:a,overview:s,fallback:h=`overview`,searchFrom:_=7,keepMounted:v=!1,labels:y,className:b,...x}){let S={...f,...y},[C,w]=u.useState(n),[T,E]=u.useState(``),D=u.useRef(null),O=s!==void 0&&e.length>1,k=p(e,t??C,O,h),A=e=>{t===void 0&&w(e),r?.(e)},j=e.filter(e=>m(e,T)),M=e.find(e=>e.id===k),[N]=e;if(e.length===1&&N)return(0,d.jsx)(`div`,{"data-slot":`list-detail`,className:b,...x,children:i(N)});let P=[...O&&s?[{value:`all`,label:s.label}]:[],...e.map(e=>({value:e.id,label:e.badgeText?`${e.label} (${e.badgeText})`:e.label}))],F=e=>{let t=Array.from(D.current?.querySelectorAll(`[data-slot="list-detail-item-button"]`)??[]),n=t.indexOf(document.activeElement);if(n<0)return;let r=e.key===`ArrowDown`?n+1:e.key===`ArrowUp`?n-1:e.key===`Home`?0:e.key===`End`?t.length-1:-2;r!==-2&&(e.preventDefault(),t[Math.max(0,Math.min(t.length-1,r))]?.focus())};return(0,d.jsx)(`div`,{"data-slot":`list-detail`,className:o(`@container`,b),...x,children:(0,d.jsxs)(`div`,{className:`grid gap-3 @3xl:grid-cols-[15rem_minmax(0,1fr)]`,children:[(0,d.jsxs)(`div`,{"data-slot":`list-detail-select`,className:`flex flex-col gap-1 @3xl:hidden`,children:[a&&(0,d.jsx)(`span`,{className:`text-xs font-medium`,children:a}),(0,d.jsx)(l,{"aria-label":S.select,value:k??``,onValueChange:A,options:P})]}),(0,d.jsxs)(`nav`,{"data-slot":`list-detail-list`,"aria-label":S.select,className:`hidden min-w-0 flex-col gap-2 self-start @3xl:sticky @3xl:top-2 @3xl:flex`,children:[a&&(0,d.jsx)(`span`,{className:`text-xs font-medium`,children:a}),e.length>=_&&(0,d.jsx)(c,{value:T,onValueChange:E,placeholder:S.search.replace(`{count}`,String(e.length)),"aria-label":S.searchName}),(0,d.jsxs)(`ul`,{ref:D,onKeyDown:F,className:`flex max-h-[70vh] flex-col gap-0.5 overflow-y-auto pe-1`,children:[O&&s&&!T&&(0,d.jsx)(g,{label:s.label,description:s.description,active:k===`all`,onChoose:()=>A(`all`),value:`all`}),j.map(e=>(0,d.jsx)(g,{value:e.id,label:e.label,description:e.description,badge:e.badge,attention:e.attention,active:k===e.id,onChoose:()=>A(e.id)},e.id)),j.length===0&&(0,d.jsx)(`li`,{"data-slot":`list-detail-empty`,className:`px-2 py-1.5 text-xs text-muted-foreground`,children:S.noMatch.replace(`{query}`,T.trim())})]})]}),(0,d.jsxs)(`div`,{"data-slot":`list-detail-content`,className:`min-w-0`,children:[k===`all`&&s?s.content:null,v?e.map(e=>(0,d.jsx)(`div`,{hidden:e.id!==k,children:i(e)},e.id)):M&&i(M)]})]})})}function g({value:e,label:t,description:n,badge:r,attention:i,active:a,onChoose:s}){return(0,d.jsxs)(`li`,{"data-slot":`list-detail-item`,"data-value":e,"data-active":a?``:void 0,className:o(`flex min-w-0 items-start gap-2 rounded-md px-2 py-1.5`,a?`bg-muted`:`hover:bg-muted/60`),children:[(0,d.jsxs)(`button`,{type:`button`,"data-slot":`list-detail-item-button`,"aria-current":a?`true`:void 0,onClick:s,className:`flex min-w-0 flex-1 flex-col items-start text-start outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-sm`,children:[(0,d.jsx)(`span`,{className:o(`w-full truncate text-sm`,a&&`font-medium`),children:t}),n&&(0,d.jsx)(`span`,{className:o(`w-full truncate text-xs`,i?`text-destructive`:`text-muted-foreground`),children:n})]}),r&&(0,d.jsx)(`span`,{className:`shrink-0 pt-0.5`,children:r})]})}var _=e({ListDetailComposeTables:()=>y}),v=[{id:`orders`,label:`Orders`,days:412,missing:0},{id:`refunds`,label:`Refunds`,days:410,missing:2},{id:`products`,label:`Products`,days:1,missing:0}];function y(){return(0,d.jsx)(`div`,{className:`w-full`,children:(0,d.jsx)(h,{heading:`Tables (3)`,items:v.map(e=>({id:e.id,label:e.label,description:e.missing?`${e.missing} days missing`:`${e.days} days`,attention:e.missing>0,badge:(0,d.jsx)(s,{variant:e.missing?`destructive`:`secondary`,children:e.missing?`Failing`:`OK`}),badgeText:e.missing?`Failing`:`OK`})),children:e=>(0,d.jsxs)(`div`,{className:`flex items-center justify-between gap-3 rounded-md border border-border p-4 text-sm`,children:[(0,d.jsxs)(`span`,{children:[e.label,`: `,e.description]}),(0,d.jsx)(a,{size:`sm`,variant:`outline`,children:`Read again`})]})})})}var b=e({ListDetailDefault:()=>S}),x=[{id:`orders`,label:`Orders`,state:`OK`},{id:`refunds`,label:`Refunds`,state:`Failing`,description:`2 days missing`},{id:`products`,label:`Products`,state:`OK`},{id:`stock`,label:`Stock, daily`,state:`OK`}];function S(){return(0,d.jsx)(`div`,{className:`w-full`,children:(0,d.jsx)(h,{heading:`Tables (4)`,items:x.map(e=>({id:e.id,label:e.label,description:e.description,attention:e.state===`Failing`,badge:(0,d.jsx)(s,{variant:e.state===`Failing`?`destructive`:`secondary`,children:e.state}),badgeText:e.state})),children:e=>(0,d.jsxs)(`div`,{className:`rounded-md border border-border p-4 text-sm`,children:[(0,d.jsx)(`p`,{className:`font-medium`,children:e.label}),(0,d.jsx)(`p`,{className:`text-muted-foreground`,children:`The chosen table's days would be listed here.`})]})})})}var C=e({ListDetailOverviewAndAddress:()=>T}),w=Array.from({length:12},(e,t)=>({id:`acct-${t+1}`,label:`Widgets store ${t+1}`,description:t===7?`Cannot read refunds`:void 0}));function T(){let[e,t]=(0,u.useState)(`all`);return(0,d.jsx)(`div`,{className:`w-full`,children:(0,d.jsx)(h,{heading:`Accounts (12)`,value:e,onValueChange:t,items:w.map(e=>({...e,attention:e.description!==void 0})),overview:{label:`All accounts`,description:`1 to look at`,content:(0,d.jsx)(`ul`,{className:`divide-y divide-border rounded-md border border-border text-sm`,children:w.map(e=>(0,d.jsxs)(`li`,{className:`flex justify-between px-3 py-1.5`,children:[(0,d.jsx)(`span`,{children:e.label}),(0,d.jsx)(`span`,{className:`text-muted-foreground`,children:e.description??`All readable`})]},e.id))})},labels:{search:`Search {count} accounts`,searchName:`Search the accounts`,select:`Choose an account`},children:e=>(0,d.jsxs)(`p`,{className:`text-sm`,children:[`What the login reads of `,e.label,`.`]})})})}var E=`import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"
import { ListDetail } from "@kitora/ui/list-detail"

const tables = [
  { id: "orders", label: "Orders", days: 412, missing: 0 },
  { id: "refunds", label: "Refunds", days: 410, missing: 2 },
  { id: "products", label: "Products", days: 1, missing: 0 },
]

export function ListDetailComposeTables() {
  return (
    <div className="w-full">
      <ListDetail
        heading="Tables (3)"
        items={tables.map((t) => ({
          id: t.id,
          label: t.label,
          description: t.missing ? \`\${t.missing} days missing\` : \`\${t.days} days\`,
          attention: t.missing > 0,
          badge: <Badge variant={t.missing ? "destructive" : "secondary"}>{t.missing ? "Failing" : "OK"}</Badge>,
          badgeText: t.missing ? "Failing" : "OK",
        }))}
      >
        {(item) => (
          <div className="flex items-center justify-between gap-3 rounded-md border border-border p-4 text-sm">
            <span>{item.label}: {item.description}</span>
            <Button size="sm" variant="outline">Read again</Button>
          </div>
        )}
      </ListDetail>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>r(()=>import(`./compose-Sx4CLupc.js`),[]));var D=`import { Badge } from "@kitora/ui/badge"
import { ListDetail } from "@kitora/ui/list-detail"

const tables = [
  { id: "orders", label: "Orders", state: "OK" },
  { id: "refunds", label: "Refunds", state: "Failing", description: "2 days missing" },
  { id: "products", label: "Products", state: "OK" },
  { id: "stock", label: "Stock, daily", state: "OK" },
]

export function ListDetailDefault() {
  return (
    <div className="w-full">
      <ListDetail
        heading="Tables (4)"
        items={tables.map((t) => ({
          id: t.id,
          label: t.label,
          description: t.description,
          attention: t.state === "Failing",
          badge: <Badge variant={t.state === "Failing" ? "destructive" : "secondary"}>{t.state}</Badge>,
          badgeText: t.state,
        }))}
      >
        {(item) => (
          <div className="rounded-md border border-border p-4 text-sm">
            <p className="font-medium">{item.label}</p>
            <p className="text-muted-foreground">The chosen table's days would be listed here.</p>
          </div>
        )}
      </ListDetail>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(D,()=>r(()=>import(`./default-CxxAd9z1.js`),[]));var O=`import { useState } from "react"
import { LIST_DETAIL_ALL, ListDetail } from "@kitora/ui/list-detail"

const accounts = Array.from({ length: 12 }, (_, i) => ({
  id: \`acct-\${i + 1}\`,
  label: \`Widgets store \${i + 1}\`,
  description: i === 7 ? "Cannot read refunds" : undefined,
}))

export function ListDetailOverviewAndAddress() {
  // An app keeps this in its address (?account=…), so a link opens the same account.
  const [value, setValue] = useState<string>(LIST_DETAIL_ALL)
  return (
    <div className="w-full">
      <ListDetail
        heading="Accounts (12)"
        value={value}
        onValueChange={setValue}
        items={accounts.map((a) => ({ ...a, attention: a.description !== undefined }))}
        overview={{
          label: "All accounts",
          description: "1 to look at",
          content: (
            <ul className="divide-y divide-border rounded-md border border-border text-sm">
              {accounts.map((a) => (
                <li key={a.id} className="flex justify-between px-3 py-1.5">
                  <span>{a.label}</span>
                  <span className="text-muted-foreground">{a.description ?? "All readable"}</span>
                </li>
              ))}
            </ul>
          ),
        }}
        labels={{ search: "Search {count} accounts", searchName: "Search the accounts", select: "Choose an account" }}
      >
        {(item) => <p className="text-sm">What the login reads of {item.label}.</p>}
      </ListDetail>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(O,()=>r(()=>import(`./overview-and-address-g3cc3lgU.js`),[]));var k={"./demos/list-detail/compose.tsx":_,"./demos/list-detail/default.tsx":b,"./demos/list-detail/overview-and-address.tsx":C},A={"./demos/list-detail/compose.tsx":E,"./demos/list-detail/default.tsx":D,"./demos/list-detail/overview-and-address.tsx":O};export{k as modules,A as sources};