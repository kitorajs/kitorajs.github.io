import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./ellipsis-B5YBMnRv.js";import{s as n}from"./kit-docs-BxfkL8FS.js";import{t as r}from"./log-out-Bt96Sx86.js";import{t as i}from"./settings-DIBg9sIw.js";import{t as a}from"./user-B9chnQTX.js";import{t as o}from"./command-palette-w-FTZmVz.js";import{Qc as s,mi as c,nl as l,zc as u}from"./index-YT43GRdg.js";import{t as d}from"./badge-CZzZ4iqZ.js";import{t as f}from"./app-shell-BuNE4OQf.js";import{n as p}from"./breadcrumbs-BbUvuJRr.js";import{a as m,o as h,r as g,s as _}from"./header-Bo1PM396.js";import{n as v,r as y}from"./page-xq3UgUbu.js";import"./kit-gallery-CdCi00Sn.js";import{t as b}from"./example-DPrX31pq.js";import{t as x}from"./-kits.shell.shared-h8jnDnkX.js";var S=e(l(),1),C=s(),w=[{id:`acme`,label:`Acme`,href:`/`},{id:`eng`,label:`Engineering`,href:`/eng`},{id:`platform`,label:`Platform`,href:`/eng/platform`},{id:`api`,label:`API gateway`,href:`/eng/platform/api`},{id:`rfc`,label:`RFC 112: rate limits`}];function T(){let[e,t]=(0,S.useState)(`nowhere yet`);return(0,C.jsxs)(`div`,{className:`flex flex-col gap-3 p-4 text-[13px]`,children:[(0,C.jsx)(p,{items:w,onNavigate:(e,n)=>{n.preventDefault(),t(e.label)}}),(0,C.jsx)(p,{items:w,max:3,onNavigate:(e,n)=>{n.preventDefault(),t(e.label)}}),(0,C.jsxs)(`span`,{role:`status`,className:`text-muted-foreground`,children:[`Last clicked: `,e]})]})}var E=`import { useState } from "react"
import { ShellBreadcrumbs, type Crumb } from "@kitora/shell"

const TRAIL: readonly Crumb[] = [
  { id: "acme", label: "Acme", href: "/" },
  { id: "eng", label: "Engineering", href: "/eng" },
  { id: "platform", label: "Platform", href: "/eng/platform" },
  { id: "api", label: "API gateway", href: "/eng/platform/api" },
  { id: "rfc", label: "RFC 112: rate limits" },
]

/** A long trail folds its middle into an ellipsis menu; the last step is the current page. */
export function BasicBreadcrumbs() {
  const [went, setWent] = useState("nowhere yet")
  return (
    <div className="flex flex-col gap-3 p-4 text-[13px]">
      <ShellBreadcrumbs items={TRAIL} onNavigate={(c, e) => { e.preventDefault(); setWent(c.label) }} />
      <ShellBreadcrumbs items={TRAIL} max={3} onNavigate={(c, e) => { e.preventDefault(); setWent(c.label) }} />
      <span role="status" className="text-muted-foreground">Last clicked: {went}</span>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>u(()=>import(`./breadcrumbs-C6eLtjVW.js`),[]));var D=[{id:`go-dashboard`,label:`Go to Dashboard`,group:`Navigate`},{id:`go-billing`,label:`Go to Billing`,group:`Navigate`},{id:`new-project`,label:`New project`,group:`Create`,shortcut:`⌥N`},{id:`invite`,label:`Invite a teammate`,group:`Create`}];function O(){let[e,t]=(0,S.useState)(!1),[n,r]=(0,S.useState)(`nothing yet`);return(0,C.jsxs)(`div`,{className:`flex flex-col items-start gap-3 p-4 text-[13px]`,children:[(0,C.jsx)(h,{onOpen:()=>t(!0),placeholder:`Search or jump to…`}),(0,C.jsxs)(`span`,{role:`status`,className:`text-muted-foreground`,children:[`Ran: `,n]}),(0,C.jsx)(o,{commands:D,shortcut:!1,open:e,onOpenChange:t,onRun:e=>r(e.label)})]})}var k=`import { useState } from "react"
import { ShellSearch } from "@kitora/shell"
import { CommandPalette } from "@kitora/overlay"

const COMMANDS = [
  { id: "go-dashboard", label: "Go to Dashboard", group: "Navigate" },
  { id: "go-billing", label: "Go to Billing", group: "Navigate" },
  { id: "new-project", label: "New project", group: "Create", shortcut: "⌥N" },
  { id: "invite", label: "Invite a teammate", group: "Create" },
] as const

/** The header's search field opens your palette; here the overlay kit's CommandPalette. */
export function BasicSearch() {
  const [open, setOpen] = useState(false)
  const [ran, setRan] = useState("nothing yet")
  return (
    <div className="flex flex-col items-start gap-3 p-4 text-[13px]">
      <ShellSearch onOpen={() => setOpen(true)} placeholder="Search or jump to…" />
      <span role="status" className="text-muted-foreground">Ran: {ran}</span>
      <CommandPalette commands={COMMANDS} shortcut={false} open={open} onOpenChange={setOpen} onRun={(c) => setRan(c.label)} />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>u(()=>import(`./search-B3IPqXC0.js`),[]));var A=[{id:`n1`,who:`Priya`,what:`assigned you ENG-412`,when:`2m`},{id:`n2`,who:`Marco`,what:`commented on Pricing v3`,when:`1h`}];function j(){let[e,t]=(0,S.useState)(A),[n,o]=(0,S.useState)(`nothing yet`);return(0,C.jsx)(f,{layout:`top-nav`,header:(0,C.jsx)(g,{start:(0,C.jsx)(`span`,{className:`font-semibold`,children:`Acme`}),end:(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(m,{count:e.length,children:[(0,C.jsxs)(`div`,{className:`flex items-center justify-between border-b px-3 py-2`,children:[(0,C.jsx)(`span`,{className:`font-semibold`,children:`Notifications`}),(0,C.jsx)(`button`,{type:`button`,className:`text-[12px] text-muted-foreground hover:text-foreground`,onClick:()=>t([]),children:`Mark all read`})]}),e.length===0?(0,C.jsx)(`p`,{className:`p-6 text-center text-muted-foreground`,children:`You are all caught up.`}):(0,C.jsx)(`ul`,{className:`py-1`,children:e.map(e=>(0,C.jsxs)(`li`,{className:`flex gap-2 px-3 py-1.5`,children:[(0,C.jsxs)(`span`,{className:`flex-1`,children:[(0,C.jsx)(`b`,{className:`font-medium`,children:e.who}),` `,e.what]}),(0,C.jsx)(`span`,{className:`text-muted-foreground tabular-nums`,children:e.when})]},e.id))})]}),(0,C.jsx)(_,{name:`Dana Wu`,email:`dana@acme.dev`,actions:[{id:`profile`,label:`Profile`,icon:(0,C.jsx)(a,{}),onSelect:()=>o(`Profile`)},{id:`settings`,label:`Settings`,icon:(0,C.jsx)(i,{}),shortcut:`⌘,`,onSelect:()=>o(`Settings`)},{id:`out`,label:`Sign out`,icon:(0,C.jsx)(r,{}),destructive:!0,separatorBefore:!0,onSelect:()=>o(`Sign out`)}]})]})}),children:(0,C.jsxs)(`p`,{role:`status`,className:`p-4 text-muted-foreground`,children:[`Menu choice: `,n]})})}var M=`import { useState } from "react"
import { AppShell, ShellHeader, ShellNotifications, ShellUserMenu } from "@kitora/shell"
import { LogOut, Settings, User } from "lucide-react"

const INITIAL = [
  { id: "n1", who: "Priya", what: "assigned you ENG-412", when: "2m" },
  { id: "n2", who: "Marco", what: "commented on Pricing v3", when: "1h" },
]

/** The header's trailing slots: a notifications bell with its unread count, and the account menu. */
export function BasicHeaderMenus() {
  const [items, setItems] = useState(INITIAL)
  const [last, setLast] = useState("nothing yet")
  return (
    <AppShell
      layout="top-nav"
      header={
        <ShellHeader
          start={<span className="font-semibold">Acme</span>}
          end={
            <>
              <ShellNotifications count={items.length}>
                <div className="flex items-center justify-between border-b px-3 py-2">
                  <span className="font-semibold">Notifications</span>
                  <button type="button" className="text-[12px] text-muted-foreground hover:text-foreground" onClick={() => setItems([])}>Mark all read</button>
                </div>
                {items.length === 0 ? <p className="p-6 text-center text-muted-foreground">You are all caught up.</p> : (
                  <ul className="py-1">{items.map((n) => <li key={n.id} className="flex gap-2 px-3 py-1.5"><span className="flex-1"><b className="font-medium">{n.who}</b> {n.what}</span><span className="text-muted-foreground tabular-nums">{n.when}</span></li>)}</ul>
                )}
              </ShellNotifications>
              <ShellUserMenu
                name="Dana Wu"
                email="dana@acme.dev"
                actions={[
                  { id: "profile", label: "Profile", icon: <User />, onSelect: () => setLast("Profile") },
                  { id: "settings", label: "Settings", icon: <Settings />, shortcut: "⌘,", onSelect: () => setLast("Settings") },
                  { id: "out", label: "Sign out", icon: <LogOut />, destructive: true, separatorBefore: true, onSelect: () => setLast("Sign out") },
                ]}
              />
            </>
          }
        />
      }
    >
      <p role="status" className="p-4 text-muted-foreground">Menu choice: {last}</p>
    </AppShell>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(M,()=>u(()=>import(`./header-menus-C__FBstE.js`),[]));var N=[{id:`overview`,label:`Overview`},{id:`issues`,label:`Issues`,count:42},{id:`members`,label:`Members`,count:8},{id:`settings`,label:`Settings`}];function P(){let[e,t]=(0,S.useState)(`issues`);return(0,C.jsx)(y,{kicker:`Projects / Website`,title:`Website`,description:`Marketing site and docs.`,actions:(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(c,{variant:`outline`,size:`sm`,children:`Share`}),(0,C.jsx)(c,{size:`sm`,children:`New issue`})]}),tabs:(0,C.jsx)(v,{tabs:N,active:e,onSelect:(e,n)=>{n.preventDefault(),t(e.id)}}),children:(0,C.jsxs)(`p`,{className:`text-[13px] text-muted-foreground`,children:[`Showing the `,N.find(t=>t.id===e)?.label,` tab.`]})})}var F=`import { useState } from "react"
import { PageTabs, ShellPage, type PageTab } from "@kitora/shell"
import { Button } from "@kitora/ui/button"

const TABS: readonly PageTab[] = [
  { id: "overview", label: "Overview" },
  { id: "issues", label: "Issues", count: 42 },
  { id: "members", label: "Members", count: 8 },
  { id: "settings", label: "Settings" },
]

/** A page header: kicker, title, description, actions and a row of sub-page tabs. */
export function BasicPageHeader() {
  const [tab, setTab] = useState("issues")
  return (
    <ShellPage
      kicker="Projects / Website"
      title="Website"
      description="Marketing site and docs."
      actions={<><Button variant="outline" size="sm">Share</Button><Button size="sm">New issue</Button></>}
      tabs={<PageTabs tabs={TABS} active={tab} onSelect={(t, e) => { e.preventDefault(); setTab(t.id) }} />}
    >
      <p className="text-[13px] text-muted-foreground">Showing the {TABS.find((t) => t.id === tab)?.label} tab.</p>
    </ShellPage>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(F,()=>u(()=>import(`./page-header-CPEJVJ1m.js`),[]));var I=`Probe job with a deliberately long name that runs on and on to test how the heading wraps beside its actions`;function L(){let e=(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(c,{variant:`outline`,size:`sm`,children:`Turn on`}),(0,C.jsx)(c,{size:`sm`,children:`Run now`})]});return(0,C.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,C.jsx)(y,{className:`min-h-0`,kicker:`Jobs`,title:(0,C.jsxs)(C.Fragment,{children:[I,` `,(0,C.jsx)(d,{variant:`outline`,className:`align-middle`,children:`Paused`})]}),description:`Copies the orders table into the warehouse every hour.`,actions:e}),(0,C.jsx)(y,{className:`min-h-0`,kicker:`Jobs · titleLines={1}`,title:I,titleLines:1,description:`Copies the orders table into the warehouse every hour.`,actions:e})]})}var R=`import { ShellPage } from "@kitora/shell"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"

const NAME = "Probe job with a deliberately long name that runs on and on to test how the heading wraps beside its actions"

/**
 * A record's page whose title is a name a person typed. The title wraps by default, so the whole name shows; \`titleLines\`
 * cuts it to a number of lines instead, with the whole name in Kitora's tooltip on hover and keyboard focus.
 */
export function BasicLongTitle() {
  const actions = (
    <>
      <Button variant="outline" size="sm">Turn on</Button>
      <Button size="sm">Run now</Button>
    </>
  )
  return (
    <div className="flex flex-col gap-6">
      <ShellPage
        className="min-h-0"
        kicker="Jobs"
        title={<>{NAME} <Badge variant="outline" className="align-middle">Paused</Badge></>}
        description="Copies the orders table into the warehouse every hour."
        actions={actions}
      />
      <ShellPage
        className="min-h-0"
        kicker="Jobs · titleLines={1}"
        title={NAME}
        titleLines={1}
        description="Copies the orders table into the warehouse every hour."
        actions={actions}
      />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(R,()=>u(()=>import(`./long-title-D_aWszsT.js`),[]));function z({titleMinWidth:e}){return(0,C.jsx)(y,{className:`min-h-0`,kicker:`Warehouses`,title:(0,C.jsxs)(C.Fragment,{children:[`Acme staging warehouse `,(0,C.jsx)(d,{variant:`outline`,className:`align-middle`,children:`Failed`})]}),description:`Example app · Development cloud · europe-west`,titleMinWidth:e,actions:(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(c,{variant:`outline`,children:`Retry`}),(0,C.jsx)(c,{variant:`outline`,size:`icon`,"aria-label":`More`,children:(0,C.jsx)(t,{"aria-hidden":!0})})]}),children:(0,C.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`3 tables · the last load failed 5 minutes ago.`})})}function B(){return(0,C.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,C.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,C.jsx)(`div`,{"data-heading-box":`phone`,className:`w-[390px] max-w-full rounded-lg border`,children:(0,C.jsx)(z,{})}),(0,C.jsx)(`div`,{"data-heading-box":`pane`,className:`w-[300px] max-w-full rounded-lg border`,children:(0,C.jsx)(z,{})})]}),(0,C.jsx)(`div`,{"data-heading-box":`wide`,className:`rounded-lg border`,children:(0,C.jsx)(z,{})}),(0,C.jsx)(`div`,{"data-heading-box":`phone-12rem`,className:`w-[390px] max-w-full rounded-lg border`,children:(0,C.jsx)(z,{titleMinWidth:`12rem`})})]})}var V=`import { ShellPage } from "@kitora/shell"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"
import { MoreHorizontal } from "lucide-react"

/** One record page: a title with a status badge, a line under it and two header actions. */
function WarehousePage({ titleMinWidth }: { readonly titleMinWidth?: string }) {
  return (
    <ShellPage
      className="min-h-0"
      kicker="Warehouses"
      title={<>Acme staging warehouse <Badge variant="outline" className="align-middle">Failed</Badge></>}
      description="Example app · Development cloud · europe-west"
      titleMinWidth={titleMinWidth}
      actions={
        <>
          <Button variant="outline">Retry</Button>
          <Button variant="outline" size="icon" aria-label="More"><MoreHorizontal aria-hidden /></Button>
        </>
      }
    >
      <p className="text-[13px] text-muted-foreground">3 tables · the last load failed 5 minutes ago.</p>
    </ShellPage>
  )
}

/**
 * The heading measures its own row, not the screen: when the actions would leave the title less than its minimum width
 * (20rem by default), they move under it and the title keeps the whole row. The same page is drawn in a phone-wide box,
 * in a narrow pane and at full width; the last box lowers the minimum for one page with \`titleMinWidth\`, so its actions
 * stay beside a narrower title (an app sets it for every page with \`<UIDefaultsProvider pageHeading={{ titleMinWidth }}>\`).
 */
export function BasicNarrowHeading() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start gap-4">
        <div data-heading-box="phone" className="w-[390px] max-w-full rounded-lg border">
          <WarehousePage />
        </div>
        <div data-heading-box="pane" className="w-[300px] max-w-full rounded-lg border">
          <WarehousePage />
        </div>
      </div>
      <div data-heading-box="wide" className="rounded-lg border">
        <WarehousePage />
      </div>
      <div data-heading-box="phone-12rem" className="w-[390px] max-w-full rounded-lg border">
        <WarehousePage titleMinWidth="12rem" />
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(V,()=>u(()=>import(`./narrow-heading-CHzkwdzF.js`),[]));function H(){return(0,C.jsxs)(`div`,{children:[(0,C.jsx)(n,{title:`Basics: header and page`,children:`The header's parts: breadcrumbs, the search trigger, notifications and the account menu, and the page header with sub-page tabs.`}),(0,C.jsx)(b,{n:1,title:`Breadcrumbs`,blurb:`A long trail folds its middle into an ellipsis menu (the second trail allows 3 steps); the current page is not a link.`,code:E,children:(0,C.jsx)(x,{testId:`shell-breadcrumbs`,height:120,children:(0,C.jsx)(T,{})})}),(0,C.jsx)(b,{n:2,title:`The search trigger`,blurb:`Looks like a field, opens your palette; here the overlay kit's CommandPalette.`,code:k,children:(0,C.jsx)(x,{testId:`shell-search`,height:110,children:(0,C.jsx)(O,{})})}),(0,C.jsx)(b,{n:3,title:`Notifications and the account menu`,blurb:`The bell shows the unread count and opens a popover with your list; the avatar opens the account menu.`,code:M,children:(0,C.jsx)(x,{testId:`shell-header-menus`,height:140,children:(0,C.jsx)(j,{})})}),(0,C.jsx)(b,{n:4,title:`The page header`,blurb:`Kicker, title, description, actions and a row of sub-page tabs with counts.`,code:F,children:(0,C.jsx)(x,{testId:`shell-page-header`,height:190,children:(0,C.jsx)(P,{})})}),(0,C.jsx)(b,{n:5,title:`A long title`,blurb:`The title wraps by default, so a long name a person typed shows whole beside the actions; titleLines cuts it to a number of lines, with the whole name in Kitora's tooltip on hover and keyboard focus.`,code:R,children:(0,C.jsx)(x,{testId:`shell-long-title`,height:300,children:(0,C.jsx)(L,{})})}),(0,C.jsx)(b,{n:6,title:`Actions on a narrow row`,blurb:`When the actions would leave the title less than its minimum width (20rem by default), they move under it and the title keeps the whole row. The heading measures its own row, so a phone, a narrow pane and a split view behave alike; titleMinWidth sets the minimum per page, UIDefaultsProvider pageHeading for the app.`,code:V,children:(0,C.jsx)(x,{testId:`shell-narrow-heading`,height:620,className:`p-4`,children:(0,C.jsx)(B,{})})})]})}export{H as component};