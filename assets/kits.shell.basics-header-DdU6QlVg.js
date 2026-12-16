import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{s as t}from"./kit-docs-DAOjTKRV.js";import{t as n}from"./log-out-B77vWrGT.js";import{t as r}from"./settings-BFvilkJm.js";import{t as i}from"./user-cgMvjqVW.js";import{t as a}from"./command-palette-CuhlcWFC.js";import{Kc as o,Nc as s,Xc as c,ci as l}from"./index-CHmuHawV.js";import{t as u}from"./badge-CiWiceQm.js";import{t as d}from"./app-shell-iMuT54tZ.js";import{n as f}from"./breadcrumbs-BQo4vrvW.js";import{a as p,o as m,r as h,s as g}from"./header-D2OmE_At.js";import{n as _,r as v}from"./page-Dy30fyzl.js";import"./kit-gallery-N-kgJ_AE.js";import{t as y}from"./example-11SmEooN.js";import{t as b}from"./-kits.shell.shared-B4DCs1uf.js";var x=e(c(),1),S=o(),C=[{id:`acme`,label:`Acme`,href:`/`},{id:`eng`,label:`Engineering`,href:`/eng`},{id:`platform`,label:`Platform`,href:`/eng/platform`},{id:`api`,label:`API gateway`,href:`/eng/platform/api`},{id:`rfc`,label:`RFC 112: rate limits`}];function w(){let[e,t]=(0,x.useState)(`nowhere yet`);return(0,S.jsxs)(`div`,{className:`flex flex-col gap-3 p-4 text-[13px]`,children:[(0,S.jsx)(f,{items:C,onNavigate:(e,n)=>{n.preventDefault(),t(e.label)}}),(0,S.jsx)(f,{items:C,max:3,onNavigate:(e,n)=>{n.preventDefault(),t(e.label)}}),(0,S.jsxs)(`span`,{role:`status`,className:`text-muted-foreground`,children:[`Last clicked: `,e]})]})}var T=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(T,()=>s(()=>import(`./breadcrumbs-DgnUj_6t.js`),[]));var E=[{id:`go-dashboard`,label:`Go to Dashboard`,group:`Navigate`},{id:`go-billing`,label:`Go to Billing`,group:`Navigate`},{id:`new-project`,label:`New project`,group:`Create`,shortcut:`⌥N`},{id:`invite`,label:`Invite a teammate`,group:`Create`}];function D(){let[e,t]=(0,x.useState)(!1),[n,r]=(0,x.useState)(`nothing yet`);return(0,S.jsxs)(`div`,{className:`flex flex-col items-start gap-3 p-4 text-[13px]`,children:[(0,S.jsx)(m,{onOpen:()=>t(!0),placeholder:`Search or jump to…`}),(0,S.jsxs)(`span`,{role:`status`,className:`text-muted-foreground`,children:[`Ran: `,n]}),(0,S.jsx)(a,{commands:E,shortcut:!1,open:e,onOpenChange:t,onRun:e=>r(e.label)})]})}var O=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(O,()=>s(()=>import(`./search-BjNhAtqY2.js`),[]));var k=[{id:`n1`,who:`Priya`,what:`assigned you ENG-412`,when:`2m`},{id:`n2`,who:`Marco`,what:`commented on Pricing v3`,when:`1h`}];function A(){let[e,t]=(0,x.useState)(k),[a,o]=(0,x.useState)(`nothing yet`);return(0,S.jsx)(d,{layout:`top-nav`,header:(0,S.jsx)(h,{start:(0,S.jsx)(`span`,{className:`font-semibold`,children:`Acme`}),end:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(p,{count:e.length,children:[(0,S.jsxs)(`div`,{className:`flex items-center justify-between border-b px-3 py-2`,children:[(0,S.jsx)(`span`,{className:`font-semibold`,children:`Notifications`}),(0,S.jsx)(`button`,{type:`button`,className:`text-[12px] text-muted-foreground hover:text-foreground`,onClick:()=>t([]),children:`Mark all read`})]}),e.length===0?(0,S.jsx)(`p`,{className:`p-6 text-center text-muted-foreground`,children:`You are all caught up.`}):(0,S.jsx)(`ul`,{className:`py-1`,children:e.map(e=>(0,S.jsxs)(`li`,{className:`flex gap-2 px-3 py-1.5`,children:[(0,S.jsxs)(`span`,{className:`flex-1`,children:[(0,S.jsx)(`b`,{className:`font-medium`,children:e.who}),` `,e.what]}),(0,S.jsx)(`span`,{className:`text-muted-foreground tabular-nums`,children:e.when})]},e.id))})]}),(0,S.jsx)(g,{name:`Dana Wu`,email:`dana@acme.dev`,actions:[{id:`profile`,label:`Profile`,icon:(0,S.jsx)(i,{}),onSelect:()=>o(`Profile`)},{id:`settings`,label:`Settings`,icon:(0,S.jsx)(r,{}),shortcut:`⌘,`,onSelect:()=>o(`Settings`)},{id:`out`,label:`Sign out`,icon:(0,S.jsx)(n,{}),destructive:!0,separatorBefore:!0,onSelect:()=>o(`Sign out`)}]})]})}),children:(0,S.jsxs)(`p`,{role:`status`,className:`p-4 text-muted-foreground`,children:[`Menu choice: `,a]})})}var j=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(j,()=>s(()=>import(`./header-menus-CtDGdvPy.js`),[]));var M=[{id:`overview`,label:`Overview`},{id:`issues`,label:`Issues`,count:42},{id:`members`,label:`Members`,count:8},{id:`settings`,label:`Settings`}];function N(){let[e,t]=(0,x.useState)(`issues`);return(0,S.jsx)(v,{kicker:`Projects / Website`,title:`Website`,description:`Marketing site and docs.`,actions:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(l,{variant:`outline`,size:`sm`,children:`Share`}),(0,S.jsx)(l,{size:`sm`,children:`New issue`})]}),tabs:(0,S.jsx)(_,{tabs:M,active:e,onSelect:(e,n)=>{n.preventDefault(),t(e.id)}}),children:(0,S.jsxs)(`p`,{className:`text-[13px] text-muted-foreground`,children:[`Showing the `,M.find(t=>t.id===e)?.label,` tab.`]})})}var P=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(P,()=>s(()=>import(`./page-header-BezwBxUY.js`),[]));var F=`Probe job with a deliberately long name that runs on and on to test how the heading wraps beside its actions`;function I(){let e=(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(l,{variant:`outline`,size:`sm`,children:`Turn on`}),(0,S.jsx)(l,{size:`sm`,children:`Run now`})]});return(0,S.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,S.jsx)(v,{className:`min-h-0`,kicker:`Jobs`,title:(0,S.jsxs)(S.Fragment,{children:[F,` `,(0,S.jsx)(u,{variant:`outline`,className:`align-middle`,children:`Paused`})]}),description:`Copies the orders table into the warehouse every hour.`,actions:e}),(0,S.jsx)(v,{className:`min-h-0`,kicker:`Jobs · titleLines={1}`,title:F,titleLines:1,description:`Copies the orders table into the warehouse every hour.`,actions:e})]})}var L=`import { ShellPage } from "@kitora/shell"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(L,()=>s(()=>import(`./long-title-vZcD72RC.js`),[]));function R(){return(0,S.jsxs)(`div`,{children:[(0,S.jsx)(t,{title:`Basics: header and page`,children:`The header's parts: breadcrumbs, the search trigger, notifications and the account menu, and the page header with sub-page tabs.`}),(0,S.jsx)(y,{n:1,title:`Breadcrumbs`,blurb:`A long trail folds its middle into an ellipsis menu (the second trail allows 3 steps); the current page is not a link.`,code:T,children:(0,S.jsx)(b,{testId:`shell-breadcrumbs`,height:120,children:(0,S.jsx)(w,{})})}),(0,S.jsx)(y,{n:2,title:`The search trigger`,blurb:`Looks like a field, opens your palette; here the overlay kit's CommandPalette.`,code:O,children:(0,S.jsx)(b,{testId:`shell-search`,height:110,children:(0,S.jsx)(D,{})})}),(0,S.jsx)(y,{n:3,title:`Notifications and the account menu`,blurb:`The bell shows the unread count and opens a popover with your list; the avatar opens the account menu.`,code:j,children:(0,S.jsx)(b,{testId:`shell-header-menus`,height:140,children:(0,S.jsx)(A,{})})}),(0,S.jsx)(y,{n:4,title:`The page header`,blurb:`Kicker, title, description, actions and a row of sub-page tabs with counts.`,code:P,children:(0,S.jsx)(b,{testId:`shell-page-header`,height:190,children:(0,S.jsx)(N,{})})}),(0,S.jsx)(y,{n:5,title:`A long title`,blurb:`The title wraps by default, so a long name a person typed shows whole beside the actions; titleLines cuts it to a number of lines, with the whole name in Kitora's tooltip on hover and keyboard focus.`,code:L,children:(0,S.jsx)(b,{testId:`shell-long-title`,height:300,children:(0,S.jsx)(I,{})})})]})}export{R as component};