import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-Nq7AS54u.js";import{s as n}from"./kit-docs-9lSF5cW1.js";import{Qc as r,lr as i,nl as a,zc as o}from"./index-yhgc1Js5.js";import{n as s}from"./use-width-CSUZHkd0.js";import{t as c}from"./bars-list-BUHhxrUu.js";import{t as l}from"./funnel-DO4obP3e.js";import"./kit-gallery-Dl24XUGN.js";import{t as u}from"./example-Bi8I4KFX.js";var d=r(),f=[{path:`/docs/getting-started`,views:8210},{path:`/`,views:12480},{path:`/pricing`,views:5130},{path:`/blog/release-notes-for-the-autumn-update`,views:2410},{path:`/docs/api`,views:3970},{path:`/changelog`,views:960},{path:`/careers`,views:410},{path:`/legal/privacy`,views:120}];function p(){return(0,d.jsx)(c,{title:`Top pages`,description:`Views, last 7 days`,data:f,label:e=>e.path,value:e=>e.views,barsLabel:`Page`,valueLabel:`Views`,limit:5,href:e=>`#page=${encodeURIComponent(e.path)}`})}var m=`import { BarsList } from "@kitora/charts"

interface Page {
  readonly path: string
  readonly views: number
}

// Made-up page views for one week.
const PAGES: readonly Page[] = [
  { path: "/docs/getting-started", views: 8210 },
  { path: "/", views: 12480 },
  { path: "/pricing", views: 5130 },
  { path: "/blog/release-notes-for-the-autumn-update", views: 2410 },
  { path: "/docs/api", views: 3970 },
  { path: "/changelog", views: 960 },
  { path: "/careers", views: 410 },
  { path: "/legal/privacy", views: 120 },
]

/** Sorted largest first, column headers, the first five rows shown and each row a link (a 44 px target in tab order). */
export function BasicBarsList() {
  return <BarsList title="Top pages" description="Views, last 7 days" data={PAGES} label={(d) => d.path} value={(d) => d.views} barsLabel="Page" valueLabel="Views" limit={5} href={(d) => \`#page=\${encodeURIComponent(d.path)}\`} />
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(m,()=>o(()=>import(`./bars-list-D9MTVQBi.js`),[]));var h=e(a(),1),g=[{name:`Search`,visits:5400,tint:`var(--dkc-1)`},{name:`Direct`,visits:3100,tint:`var(--dkc-3)`},{name:`Newsletter`,visits:1850,tint:`var(--dkc-5)`},{name:`Social`,visits:1320,tint:`var(--dkc-2)`},{name:`Partners`,visits:260,tint:`var(--dkc-7)`}];function _(){let[e,t]=(0,h.useState)(null);return(0,d.jsxs)(`div`,{className:`grid gap-2`,children:[(0,d.jsx)(c,{title:`Visits by source`,data:g,label:e=>e.name,value:e=>e.visits,color:e=>e.tint,max:6e3,minBarSize:8,renderLabel:e=>(0,d.jsx)(`span`,{"aria-hidden":`true`,className:`size-2 rounded-full`,style:{background:e.tint}}),onSelect:e=>t(e.name),formatValue:e=>e.toLocaleString(`en-US`)}),(0,d.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,"aria-live":`polite`,children:e?`Filtered to ${e}`:`Pick a source to filter the report.`})]})}var v=`import { useState } from "react"
import { BarsList } from "@kitora/charts"

interface Source {
  readonly name: string
  readonly visits: number
  readonly tint: string
}

const SOURCES: readonly Source[] = [
  { name: "Search", visits: 5400, tint: "var(--dkc-1)" },
  { name: "Direct", visits: 3100, tint: "var(--dkc-3)" },
  { name: "Newsletter", visits: 1850, tint: "var(--dkc-5)" },
  { name: "Social", visits: 1320, tint: "var(--dkc-2)" },
  { name: "Partners", visits: 260, tint: "var(--dkc-7)" },
]

/** Rows as buttons (\`onSelect\`), a colour per row, a dot before each name (\`renderLabel\`), a fixed \`max\` and \`minBarSize\` so the smallest bar still shows. */
export function BarsListOptions() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <div className="grid gap-2">
      <BarsList
        title="Visits by source"
        data={SOURCES}
        label={(d) => d.name}
        value={(d) => d.visits}
        color={(d) => d.tint}
        max={6000}
        minBarSize={8}
        renderLabel={(d) => <span aria-hidden="true" className="size-2 rounded-full" style={{ background: d.tint }} />}
        onSelect={(d) => setPicked(d.name)}
        formatValue={(v) => v.toLocaleString("en-US")}
      />
      <p className="text-[13px] text-muted-foreground" aria-live="polite">
        {picked ? \`Filtered to \${picked}\` : "Pick a source to filter the report."}
      </p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(v,()=>o(()=>import(`./bars-list-options-CG7IexlC.js`),[]));var y=[{stage:`Visited pricing`,people:18400},{stage:`Started trial`,people:6120},{stage:`Invited a teammate`,people:2890},{stage:`Connected data`,people:1910},{stage:`Paid`,people:640}];function b(){return(0,d.jsx)(l,{title:`Trial signup funnel`,description:`Unique people, last 30 days`,data:y,label:e=>e.stage,value:e=>e.people})}var x=`import { FunnelChart } from "@kitora/charts"

interface Stage {
  readonly stage: string
  readonly people: number
}

// A made-up signup funnel for one month.
const SIGNUP: readonly Stage[] = [
  { stage: "Visited pricing", people: 18400 },
  { stage: "Started trial", people: 6120 },
  { stage: "Invited a teammate", people: 2890 },
  { stage: "Connected data", people: 1910 },
  { stage: "Paid", people: 640 },
]

/** Stages in order, each joined to the next. Hover a stage, or focus the plot and use the arrow keys, to read its share of the first and of the previous step. */
export function BasicFunnel() {
  return <FunnelChart title="Trial signup funnel" description="Unique people, last 30 days" data={SIGNUP} label={(d) => d.stage} value={(d) => d.people} />
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(x,()=>o(()=>import(`./funnel-BqjAnTVp.js`),[]));var S=[{step:`Cart`,orders:920},{step:`Shipping`,orders:610},{step:`Coupon applied`,orders:640},{step:`Payment`,orders:455},{step:`Confirmed`,orders:402}];function C(){return(0,d.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,d.jsx)(l,{title:`Checkout, step to step`,data:S,label:e=>e.step,value:e=>e.orders,orientation:`horizontal`,percentOf:`previous`,height:200}),(0,d.jsx)(l,{title:`Checkout as bars`,data:S,label:e=>e.step,value:e=>e.orders,shape:`bars`,colorBy:`stage`,labels:`percent`,gap:6,height:220})]})}var w=`import { FunnelChart } from "@kitora/charts"

interface Step {
  readonly step: string
  readonly orders: number
}

// A made-up checkout; "Coupon applied" is larger than the step before it and is drawn as it is.
const CHECKOUT: readonly Step[] = [
  { step: "Cart", orders: 920 },
  { step: "Shipping", orders: 610 },
  { step: "Coupon applied", orders: 640 },
  { step: "Payment", orders: 455 },
  { step: "Confirmed", orders: 402 },
]

/** \`orientation="horizontal"\` with \`percentOf="previous"\`, then \`shape="bars"\` with \`colorBy="stage"\` and percent-only labels. */
export function FunnelOptions() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <FunnelChart title="Checkout, step to step" data={CHECKOUT} label={(d) => d.step} value={(d) => d.orders} orientation="horizontal" percentOf="previous" height={200} />
      <FunnelChart title="Checkout as bars" data={CHECKOUT} label={(d) => d.step} value={(d) => d.orders} shape="bars" colorBy="stage" labels="percent" gap={6} height={220} />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(w,()=>o(()=>import(`./funnel-options-BjrOK5FM.js`),[]));var T=[{name:`Northern region warehouses and every partner store`,orders:4210},{name:`Southern coast distribution centre`,orders:3120},{name:`Western mountain outlets`,orders:1840},{name:`Eastern islands`,orders:960}],E=`Orders per region this quarter, every channel and every partner store included`;function D(){return(0,d.jsx)(s,{text:t,children:(0,d.jsxs)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:[(0,d.jsx)(`div`,{className:`w-72 max-w-full`,children:(0,d.jsx)(c,{title:E,data:T,label:e=>e.name,value:e=>e.orders,href:e=>`#region=${encodeURIComponent(e.name)}`})}),(0,d.jsx)(i,{iconButton:{name:`label`},truncatedText:{reveal:`popover`},children:(0,d.jsx)(`div`,{className:`w-72 max-w-full`,children:(0,d.jsx)(c,{title:E,data:T,label:e=>e.name,value:e=>e.orders})})})]})})}var O=`import { BarsList, ChartConfigProvider } from "@kitora/charts"
import { TruncatedText } from "@kitora/ui/truncate"
import { UIDefaultsProvider } from "@kitora/ui/defaults"

interface Region {
  readonly name: string
  readonly orders: number
}

// Made-up orders per sales region for one quarter.
const REGIONS: readonly Region[] = [
  { name: "Northern region warehouses and every partner store", orders: 4210 },
  { name: "Southern coast distribution centre", orders: 3120 },
  { name: "Western mountain outlets", orders: 1840 },
  { name: "Eastern islands", orders: 960 },
]

const TITLE = "Orders per region this quarter, every channel and every partner store included"

/**
 * \`ChartConfigProvider text={TruncatedText}\`: the frame title is cut to one line and a bars list's labels lose the
 * browser's title; both are read the app's way (\`UIDefaultsProvider truncatedText.reveal\`). Left: Kitora's tooltip on
 * pointer rest and focus. Right: an app with no tooltips gets a "show all" button after the cut title (a label inside
 * a row link has its whole text as the link's name).
 */
export function ChartCutTexts() {
  return (
    <ChartConfigProvider text={TruncatedText}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="w-72 max-w-full">
          <BarsList title={TITLE} data={REGIONS} label={(d) => d.name} value={(d) => d.orders} href={(d) => \`#region=\${encodeURIComponent(d.name)}\`} />
        </div>
        <UIDefaultsProvider iconButton={{ name: "label" }} truncatedText={{ reveal: "popover" }}>
          <div className="w-72 max-w-full">
            <BarsList title={TITLE} data={REGIONS} label={(d) => d.name} value={(d) => d.orders} />
          </div>
        </UIDefaultsProvider>
      </div>
    </ChartConfigProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(O,()=>o(()=>import(`./cut-texts-Dh8PtwZd.js`),[]));function k(){return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(n,{title:`Basics: funnels and ranked lists`,children:`Data where order is the point: a funnel keeps its stages in the order given and shows how many make it from one to the next; a bars list ranks rows largest first.`}),(0,d.jsx)(u,{n:1,title:`Funnel`,blurb:"`label` and `value` per stage, never sorted. Labels show the value and the share of the first stage; the tooltip and the live region add the share of the previous step.",code:x,children:(0,d.jsx)(b,{})}),(0,d.jsx)(u,{n:2,title:`Funnel options`,blurb:"`orientation`, `shape` (`funnel` or `bars`), `gap`, `labels`, `percentOf` and `colorBy`. A stage larger than the one before it is drawn as it is.",code:w,children:(0,d.jsx)(C,{})}),(0,d.jsx)(u,{n:3,title:`Bars list`,blurb:"A ranked list in HTML: the name and the value are real text over a bar sized by share of the largest. `barsLabel` and `valueLabel` add headers, `limit` cuts the list and says how many were left out, `href` makes each row a link.",code:m,children:(0,d.jsx)(p,{})}),(0,d.jsx)(u,{n:4,title:`Bars list options`,blurb:"`onSelect` makes rows buttons, `color` tints each bar, `renderLabel` adds an icon before the name, `max` and `minBarSize` size the bars.",code:v,children:(0,d.jsx)(_,{})}),(0,d.jsx)(u,{n:5,title:`Cut titles and labels, read the app's way`,blurb:"`ChartConfigProvider text={TruncatedText}`: a long frame title is cut to one line and a bars list's labels drop the browser's `title`; the rest is read the way `UIDefaultsProvider truncatedText.reveal` says (Kitora's tooltip on the left, a \"show all\" button on the right). Without it a title wraps and charts loads no ui code.",code:O,children:(0,d.jsx)(D,{})})]})}export{k as component};