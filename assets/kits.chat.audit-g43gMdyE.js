import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-DLDtsxw6.js";import{Qc as n,nl as r,ss as i,zc as a}from"./index-5_MGVkUx.js";import"./kit-gallery-ZaD_2SPh.js";import{t as o}from"./example-KPV710Y1.js";import{t as s}from"./-kits.chat.shared-Dfn6e3YD.js";import{t as c}from"./audit-log-orlWySqZ.js";import{o as l,s as u}from"./fixtures-DraDTj2j.js";var d=e(r(),1),f=n();function p(){let e=i();return(0,f.jsx)(c,{entries:(0,d.useMemo)(()=>u(320,e),[e]),now:e,users:l,className:`h-full`})}var m=`import { useMemo } from "react"
import { usePageTime } from "@kitora/primitives/react"
import { AuditLogViewer } from "@kitora/chat"
import { USERS, generateAudit } from "./fixtures"

/**
 * An admin audit log: 320 events over ~40 days. Search (press /), filter by actor and action,
 * pick a time window, page with ← and →, and expand a row to see the field-level diff.
 */
export function AuditLogDemo() {
  // "now" fixed for the page: the build's in the server HTML, the visitor's right after hydration
  const now = usePageTime()
  const entries = useMemo(() => generateAudit(320, now), [now])
  return <AuditLogViewer entries={entries} now={now} users={USERS} className="h-full" />
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(m,()=>a(()=>import(`./audit-log-Bou4NMXI.js`),[]));function h(){let e=i();return(0,f.jsx)(`div`,{dir:`rtl`,className:`h-full`,children:(0,f.jsx)(c,{entries:(0,d.useMemo)(()=>u(120,e),[e]),now:e,users:l,className:`h-full`})})}var g=`import { useMemo } from "react"
import { usePageTime } from "@kitora/primitives/react"
import { AuditLogViewer } from "@kitora/chat"
import { USERS, generateAudit } from "./fixtures"

/**
 * The same audit log inside \`dir="rtl"\`: the toolbar, table and pager mirror, the pager's chevrons point the reading
 * way, and with focus inside the viewer ← turns to the next page and → to the previous one.
 */
export function AuditLogRtlDemo() {
  const now = usePageTime()
  const entries = useMemo(() => generateAudit(120, now), [now])
  return (
    <div dir="rtl" className="h-full">
      <AuditLogViewer entries={entries} now={now} users={USERS} className="h-full" />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(g,()=>a(()=>import(`./audit-log-rtl-Bb0Xl2Z-.js`),[]));function _(){return(0,f.jsxs)(`div`,{children:[(0,f.jsx)(t,{title:`Audit log`,children:`Who did what to which record, and exactly what changed. With focus inside the viewer: / searches, ← and → page, Escape clears the search.`}),(0,f.jsx)(o,{n:1,title:`An admin audit log`,blurb:`Search across action, resource, actor and IP; facet menus for actor and action group; 24h / 7d / 30d windows; numbered pagination with a page-size menu; expandable field diffs.`,code:m,children:(0,f.jsx)(s,{testId:`audit`,height:600,children:(0,f.jsx)(p,{})})}),(0,f.jsx)(o,{n:2,title:`Right to left`,blurb:'Inside `dir="rtl"` the viewer mirrors: toolbar, table and pager, with the pager\'s chevrons pointing the reading way. With focus inside it, ← turns to the next page and → to the previous one.',code:g,children:(0,f.jsx)(s,{testId:`audit-rtl`,height:600,children:(0,f.jsx)(h,{})})})]})}export{_ as component};