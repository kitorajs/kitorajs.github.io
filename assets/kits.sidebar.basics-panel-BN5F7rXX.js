import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-BjcktzW_.js";import{t as n}from"./chart-column-C4wksgIX.js";import{s as r}from"./kit-docs-BxfkL8FS.js";import{t as i}from"./house-wAtyq6jt.js";import{t as a}from"./inbox-DGYICk1D.js";import{t as o}from"./settings-DIBg9sIw.js";import{t as s}from"./users-BXM6BTys.js";import{Ai as c,Qc as l,ci as u,di as d,li as f,nl as p,zc as m}from"./index-YT43GRdg.js";import{i as h,n as g,o as _}from"./context-D2wTGwHi.js";import{i as v,o as y,r as b}from"./sidebar-D85BOYmR.js";import{c as x,o as S}from"./parts-B5PGxNNn.js";import{i as C}from"./menus-BaZuwz6z.js";import"./kit-gallery-CdCi00Sn.js";import{t as w}from"./example-DPrX31pq.js";import{t as T}from"./-kits.sidebar.shared-CuBdR_U-.js";var E=e(p(),1),D=l();function O(e){return typeof e==`object`&&!!e&&!(0,E.isValidElement)(e)&&`src`in e}function k({logo:e,className:t}){if(e==null||e===!1)return null;let n=c(`inline-grid size-[var(--sb-brand-logo,20px)] shrink-0 place-items-center overflow-hidden [&>img]:size-full [&>img]:object-contain [&>svg]:size-full`,t);return O(e)?(0,D.jsxs)(`span`,{"data-sidebar-brand-logo":``,className:n,children:[(0,D.jsx)(`img`,{src:e.src,alt:e.alt??``,className:c(e.srcDark&&`dark:hidden`)}),e.srcDark?(0,D.jsx)(`img`,{src:e.srcDark,alt:e.alt??``,className:`hidden dark:block`}):null]}):(0,D.jsx)(`span`,{"aria-hidden":`true`,"data-sidebar-brand-logo":``,className:n,children:e})}function A({children:e,className:n}){return(0,D.jsx)(t,{"data-sidebar-brand-name":``,side:`bottom`,className:c(`text-[13.5px] font-semibold text-[var(--sbc-fg)]`,n),children:e})}function j({children:e,className:t}){return(0,D.jsx)(`span`,{"data-sidebar-brand-badge":``,className:c(`shrink-0 rounded px-1 text-[10.5px] leading-4 font-medium text-[var(--sbc-muted)] ring-1 ring-[var(--sbc-border)]`,t),children:e})}var M=({children:e,...t})=>(0,D.jsx)(`a`,{...t,children:e});function N({name:e,logo:t,href:n,onNavigate:r,renderLink:i=M,badge:a,trailing:o,className:s,classNames:l={}}){let p=_()===`rail`,m=`outline-none focus-visible:ring-2 focus-visible:ring-[var(--sbc-accent)]`;if(p){let a=c(`grid size-9 place-items-center rounded-md [--sb-brand-logo:24px]`,s,l.root),o=(0,D.jsx)(k,{logo:t,className:l.logo});return n===void 0?(0,D.jsx)(`div`,{role:`img`,"aria-label":e,"data-sidebar-brand":``,"data-rail":``,className:a,children:o}):(0,D.jsxs)(u,{children:[(0,D.jsx)(d,{render:i({href:n,className:c(a,`hover:bg-[var(--sbc-hover)]`,m),"aria-label":e,"data-sidebar-brand":``,onClick:r,children:o})}),(0,D.jsx)(f,{side:`right`,children:e})]})}let h=(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(k,{logo:t,className:l.logo}),(0,D.jsx)(A,{className:l.name,children:e}),a?(0,D.jsx)(j,{className:l.badge,children:a}):null]}),g=`flex h-[max(2rem,var(--sb-row-h))] min-w-0 flex-1 items-center gap-2 rounded-md px-1.5 text-start`;return(0,D.jsxs)(`div`,{"data-sidebar-brand-row":``,className:c(`flex w-full items-center gap-1`,s,l.root),children:[n===void 0?(0,D.jsx)(`div`,{"data-sidebar-brand":``,className:g,children:h}):i({href:n,className:c(g,`hover:bg-[var(--sbc-hover)]`,m),"data-sidebar-brand":``,onClick:r,children:h}),o?(0,D.jsx)(`div`,{"data-sidebar-brand-trailing":``,className:c(`flex shrink-0 items-center gap-0.5`,l.trailing),children:o}):null]})}var P=Object.assign(N,{Logo:k,Name:A,Badge:j}),F={home:i,inbox:a,users:s,settings:o},I=[{id:`main`,label:``,items:[{id:`home`,label:`Home`,href:`/home`,icon:{name:`home`}},{id:`inbox`,label:`Inbox`,href:`/inbox`,icon:{name:`inbox`}},{id:`people`,label:`People`,href:`/people`,icon:{name:`users`}},{id:`settings`,label:`Settings`,href:`/settings`,icon:{name:`settings`}}]}];function L(){return(0,D.jsxs)(`div`,{className:`h-full`,children:[(0,D.jsx)(S,{}),(0,D.jsx)(g,{icons:F,location:`/home`,label:`Rail`,collapse:`rail`,children:(0,D.jsx)(x,{sidebar:(0,D.jsx)(b,{header:(0,D.jsx)(y,{}),children:(0,D.jsx)(v,{nav:I,onNavigate:(e,t)=>t.preventDefault()})}),children:(0,D.jsx)(`div`,{className:`p-3 text-[13px] text-muted-foreground`,children:`Press the toggle at the top of the sidebar.`})})})]})}var R=`import { Home, Inbox, Settings, Users } from "lucide-react"
import { Sidebar, SidebarLayout, SidebarNav, SidebarProvider, SidebarStyles, SidebarTrigger, type NavSection, type SidebarIconComponent } from "@kitora/sidebar"

// \`{ name }\` icons resolve through this registry; the rail shows them alone, with the label as a tooltip.
const ICONS: Readonly<Record<string, SidebarIconComponent>> = { home: Home, inbox: Inbox, users: Users, settings: Settings }

const NAV: readonly NavSection[] = [
  {
    id: "main",
    label: "",
    items: [
      { id: "home", label: "Home", href: "/home", icon: { name: "home" } },
      { id: "inbox", label: "Inbox", href: "/inbox", icon: { name: "inbox" } },
      { id: "people", label: "People", href: "/people", icon: { name: "users" } },
      { id: "settings", label: "Settings", href: "/settings", icon: { name: "settings" } },
    ],
  },
]

/** The trigger (or ⌘B) collapses the panel to the icon rail and back; \`collapse="rail"\` is the default. */
export function BasicIconRail() {
  return (
    <div className="h-full">
      <SidebarStyles />
      <SidebarProvider icons={ICONS} location="/home" label="Rail" collapse="rail">
        <SidebarLayout sidebar={<Sidebar header={<SidebarTrigger />}><SidebarNav nav={NAV} onNavigate={(_item, event) => event.preventDefault()} /></Sidebar>}>
          <div className="p-3 text-[13px] text-muted-foreground">Press the toggle at the top of the sidebar.</div>
        </SidebarLayout>
      </SidebarProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>m(()=>import(`./icon-rail-DQhBhuyJ.js`),[]));var z=[{id:`main`,label:``,items:[{id:`home`,label:`Home`,href:`/home`},{id:`inbox`,label:`Inbox`,href:`/inbox`},{id:`settings`,label:`Settings`,href:`/settings`}]}];function B(){return(0,D.jsxs)(`div`,{className:`h-full`,children:[(0,D.jsx)(S,{}),(0,D.jsx)(g,{band:`phone`,location:`/home`,label:`Menu`,children:(0,D.jsx)(x,{sidebar:(0,D.jsx)(b,{children:(0,D.jsx)(v,{nav:z,onNavigate:(e,t)=>t.preventDefault()})}),children:(0,D.jsxs)(`div`,{className:`flex h-10 items-center gap-2 border-b px-2 text-[13px] font-medium`,children:[(0,D.jsx)(y,{}),`Home`]})})})]})}var V=`import { Sidebar, SidebarLayout, SidebarNav, SidebarProvider, SidebarStyles, SidebarTrigger, type NavSection } from "@kitora/sidebar"

const NAV: readonly NavSection[] = [{ id: "main", label: "", items: [{ id: "home", label: "Home", href: "/home" }, { id: "inbox", label: "Inbox", href: "/inbox" }, { id: "settings", label: "Settings", href: "/settings" }] }]

/**
 * On a phone the sidebar is a sheet: the trigger opens it, Escape, the scrim or a link closes it.
 * The band comes from the viewport; \`band="phone"\` forces it here so the demo shows on a desktop.
 */
export function BasicMobileSheet() {
  return (
    <div className="h-full">
      <SidebarStyles />
      <SidebarProvider band="phone" location="/home" label="Menu">
        <SidebarLayout sidebar={<Sidebar><SidebarNav nav={NAV} onNavigate={(_item, event) => event.preventDefault()} /></Sidebar>}>
          <div className="flex h-10 items-center gap-2 border-b px-2 text-[13px] font-medium">
            <SidebarTrigger />
            Home
          </div>
        </SidebarLayout>
      </SidebarProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(V,()=>m(()=>import(`./mobile-sheet-CSfkf3tZ.js`),[]));var H=[{id:`main`,label:``,items:[{id:`home`,label:`Home`,href:`/home`},{id:`docs`,label:`Documents`,href:`/docs`},{id:`archive`,label:`Archive`,href:`/archive`}]}];function U(){let{width:e,collapsed:t}=h();return(0,D.jsx)(`div`,{className:`p-3 font-mono text-[12px] text-muted-foreground tabular-nums`,children:t?`collapsed to the rail`:`width ${Math.round(e)} px`})}function W(){return(0,D.jsxs)(`div`,{className:`h-full`,children:[(0,D.jsx)(S,{}),(0,D.jsx)(g,{location:`/home`,label:`Resizable`,defaultState:{width:200},children:(0,D.jsx)(x,{minWidth:160,maxWidth:320,sidebar:(0,D.jsx)(b,{children:(0,D.jsx)(v,{nav:H,onNavigate:(e,t)=>t.preventDefault()})}),children:(0,D.jsx)(U,{})})})]})}var G=`import { Sidebar, SidebarLayout, SidebarNav, SidebarProvider, SidebarStyles, useSidebar, type NavSection } from "@kitora/sidebar"

const NAV: readonly NavSection[] = [{ id: "main", label: "", items: [{ id: "home", label: "Home", href: "/home" }, { id: "docs", label: "Documents", href: "/docs" }, { id: "archive", label: "Archive", href: "/archive" }] }]

/** The sidebar's width, read from the provider's state. */
function Width() {
  const { width, collapsed } = useSidebar()
  return <div className="p-3 font-mono text-[12px] text-muted-foreground tabular-nums">{collapsed ? "collapsed to the rail" : \`width \${Math.round(width)} px\`}</div>
}

/** Drag the sidebar's edge between minWidth and maxWidth; drag past half the minimum to collapse. Double-click the edge to reset. */
export function BasicResize() {
  return (
    <div className="h-full">
      <SidebarStyles />
      <SidebarProvider location="/home" label="Resizable" defaultState={{ width: 200 }}>
        <SidebarLayout minWidth={160} maxWidth={320} sidebar={<Sidebar><SidebarNav nav={NAV} onNavigate={(_item, event) => event.preventDefault()} /></Sidebar>}>
          <Width />
        </SidebarLayout>
      </SidebarProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(G,()=>m(()=>import(`./resize-D3xZFiij.js`),[]));var K={home:i,inbox:a,chart:n,settings:o},q=[{id:`main`,label:``,items:[{id:`home`,label:`Home`,href:`/home`,icon:{name:`home`}},{id:`inbox`,label:`Inbox`,href:`/inbox`,icon:{name:`inbox`}},{id:`revenue`,label:`Quarterly revenue reconciliation for every region`,href:`/revenue`,icon:{name:`chart`}},{id:`settings`,label:`Settings`,href:`/settings`,icon:{name:`settings`}}]}],J=[{id:`north`,name:`North team`,icon:{initials:`NT`,color:`#2563eb`}},{id:`south`,name:`South team`,icon:{initials:`ST`,color:`#16a34a`}}];function Y(){return(0,D.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,children:[(0,D.jsx)(`rect`,{width:`24`,height:`24`,rx:`6`,fill:`#7c3aed`}),(0,D.jsx)(`path`,{d:`M7 17 12 7l5 10M9 13.5h6`,stroke:`white`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}function X(){let[e,t]=(0,E.useState)(`north`),[n,r]=(0,E.useState)(!0);return(0,D.jsxs)(`div`,{className:`flex h-full flex-col`,children:[(0,D.jsxs)(`label`,{className:`flex items-center gap-2 border-b px-3 py-1.5 text-[12px] text-muted-foreground`,children:[(0,D.jsx)(`input`,{type:`checkbox`,checked:n,onChange:e=>r(e.target.checked)}),`Several workspaces (show the switcher)`]}),(0,D.jsx)(S,{}),(0,D.jsx)(g,{icons:K,location:`/home`,label:`Brand`,collapse:`rail`,children:(0,D.jsx)(x,{className:`min-h-0 flex-1`,sidebar:(0,D.jsx)(b,{header:(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(P,{name:`Acme Analytics`,logo:(0,D.jsx)(Y,{}),badge:`Beta`,href:`/home`,onNavigate:e=>e.preventDefault(),trailing:(0,D.jsx)(y,{})}),n?(0,D.jsx)(C,{workspaces:J,current:e,onSelect:t}):null]}),children:(0,D.jsx)(v,{nav:q,onNavigate:(e,t)=>t.preventDefault()})}),children:(0,D.jsx)(`div`,{className:`p-3 text-[13px] text-muted-foreground`,children:`Rest the pointer on the long row, or Tab into the nav and arrow down to it.`})})})]})}var Z=`import { useState } from "react"
import { BarChart3, Home, Inbox, Settings } from "lucide-react"
import { Sidebar, SidebarBrand, SidebarLayout, SidebarNav, SidebarProvider, SidebarStyles, SidebarTrigger, WorkspaceSwitcher, type NavSection, type SidebarIconComponent, type WorkspaceOption } from "@kitora/sidebar"

const ICONS: Readonly<Record<string, SidebarIconComponent>> = { home: Home, inbox: Inbox, chart: BarChart3, settings: Settings }

// A long label: it is cut with an ellipsis and shows whole in Kitora's tooltip when the pointer rests on the row or the
// row gets keyboard focus; a label that fits shows no tooltip at all.
const NAV: readonly NavSection[] = [
  {
    id: "main",
    label: "",
    items: [
      { id: "home", label: "Home", href: "/home", icon: { name: "home" } },
      { id: "inbox", label: "Inbox", href: "/inbox", icon: { name: "inbox" } },
      { id: "revenue", label: "Quarterly revenue reconciliation for every region", href: "/revenue", icon: { name: "chart" } },
      { id: "settings", label: "Settings", href: "/settings", icon: { name: "settings" } },
    ],
  },
]

const WORKSPACES: readonly WorkspaceOption[] = [
  { id: "north", name: "North team", icon: { initials: "NT", color: "#2563eb" } },
  { id: "south", name: "South team", icon: { initials: "ST", color: "#16a34a" } },
]

/** The product's mark, an inline SVG (any node works, or \`{ src, srcDark }\` for an image with a dark variant). */
function AcmeMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#7c3aed" />
      <path d="M7 17 12 7l5 10M9 13.5h6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * \`SidebarBrand\` in the header: the product's logo and name (a link home), a badge and the toggle; the workspace
 * switcher under it reads as one block. Collapse to the rail: the logo alone, named by its tooltip. With one workspace
 * an app leaves the switcher out and the brand still starts the sidebar.
 */
export function BasicBrand() {
  const [current, setCurrent] = useState("north")
  const [switcher, setSwitcher] = useState(true)
  return (
    <div className="flex h-full flex-col">
      <label className="flex items-center gap-2 border-b px-3 py-1.5 text-[12px] text-muted-foreground">
        <input type="checkbox" checked={switcher} onChange={(e) => setSwitcher(e.target.checked)} />
        Several workspaces (show the switcher)
      </label>
      <SidebarStyles />
      <SidebarProvider icons={ICONS} location="/home" label="Brand" collapse="rail">
        <SidebarLayout
          className="min-h-0 flex-1"
          sidebar={
            <Sidebar
              header={
                <>
                  <SidebarBrand name="Acme Analytics" logo={<AcmeMark />} badge="Beta" href="/home" onNavigate={(event) => event.preventDefault()} trailing={<SidebarTrigger />} />
                  {switcher ? <WorkspaceSwitcher workspaces={WORKSPACES} current={current} onSelect={setCurrent} /> : null}
                </>
              }
            >
              <SidebarNav nav={NAV} onNavigate={(_item, event) => event.preventDefault()} />
            </Sidebar>
          }
        >
          <div className="p-3 text-[13px] text-muted-foreground">Rest the pointer on the long row, or Tab into the nav and arrow down to it.</div>
        </SidebarLayout>
      </SidebarProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>m(()=>import(`./brand-DP8FDosT.js`),[]));function Q(){return(0,D.jsxs)(`div`,{children:[(0,D.jsx)(r,{title:`Basics: the panel`,children:`The panel collapses to an icon rail, resizes from its edge, and becomes a sheet on a phone.`}),(0,D.jsx)(w,{n:1,title:`Collapse to an icon rail`,blurb:`The toggle (or ⌘B) folds the panel to its icons; hover one for its label.`,code:R,children:(0,D.jsx)(T,{testId:`basic-rail`,height:220,children:(0,D.jsx)(L,{})})}),(0,D.jsx)(w,{n:2,title:`Resizing`,blurb:`Drag the sidebar's edge between 160 and 320 px; drag below 80 px to collapse it.`,code:G,children:(0,D.jsx)(T,{testId:`basic-resize`,height:180,children:(0,D.jsx)(W,{})})}),(0,D.jsx)(w,{n:3,title:`A mobile sheet`,blurb:`Forced to the phone band: the toggle opens the nav as a sheet from the left edge.`,code:V,children:(0,D.jsx)(T,{testId:`basic-sheet`,height:200,className:`max-w-[380px]`,children:(0,D.jsx)(B,{})})}),(0,D.jsx)(w,{n:4,title:`The product's brand in the header`,blurb:`SidebarBrand: the logo and the product's name (a link home), a badge and the toggle, above the workspace switcher; the rail keeps the logo alone, named by its tooltip. A long nav label is cut and shows whole in Kitora's tooltip, never a browser title.`,code:Z,children:(0,D.jsx)(T,{testId:`basic-brand`,height:260,children:(0,D.jsx)(X,{})})})]})}export{Q as component};