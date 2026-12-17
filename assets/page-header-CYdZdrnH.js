import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{t as n}from"./ellipsis-B5YBMnRv.js";import{t as r}from"./plus-DA1tmdmf.js";import{t as i}from"./save-CxyVf1eY.js";import{Qc as a,mi as o,nl as s,zc as c}from"./index-YT43GRdg.js";import{t as l}from"./badge-CZzZ4iqZ.js";import{n as u}from"./breadcrumbs-BbUvuJRr.js";import{n as d,r as f,t as p}from"./page-xq3UgUbu.js";var m=e({PageHeaderComposeProjectsHeader:()=>y}),h=t(s(),1),g=a(),_=[{id:`acme`,label:`Acme`,href:`#acme`},{id:`projects`,label:`Projects`}],v=[{id:`active`,label:`Active`,count:12},{id:`archived`,label:`Archived`,count:4},{id:`templates`,label:`Templates`}];function y(){let[e,t]=(0,h.useState)(`active`);return(0,g.jsx)(`div`,{className:`w-full max-w-2xl rounded-lg border border-border bg-background`,children:(0,g.jsxs)(p.Root,{children:[(0,g.jsxs)(p.Header,{tabs:!0,children:[(0,g.jsx)(p.Kicker,{children:(0,g.jsx)(u,{items:_,onNavigate:(e,t)=>t.preventDefault()})}),(0,g.jsxs)(p.Heading,{actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(o,{variant:`outline`,size:`sm`,children:`Import`}),(0,g.jsxs)(o,{size:`sm`,children:[(0,g.jsx)(r,{}),`New project`]})]}),children:[(0,g.jsxs)(p.Title,{className:`flex flex-wrap items-center gap-2`,children:[`Projects `,(0,g.jsx)(l,{variant:`secondary`,children:`12 active`})]}),(0,g.jsx)(p.Description,{children:`Everything your team is shipping this quarter.`})]}),(0,g.jsx)(`div`,{className:`mt-2`,children:(0,g.jsx)(d,{tabs:v,active:e,onSelect:(e,n)=>{n.preventDefault(),t(e.id)}})})]}),(0,g.jsx)(p.Body,{children:(0,g.jsxs)(`p`,{className:`text-[13px] text-muted-foreground`,children:[`Showing `,v.find(t=>t.id===e)?.label.toLowerCase(),` projects.`]})})]})})}var b=e({PageHeaderOnANarrowRow:()=>x});function x(){return(0,g.jsx)(`div`,{className:`w-[390px] max-w-full rounded-lg border border-border bg-background`,children:(0,g.jsx)(f,{kicker:`Warehouses`,title:(0,g.jsxs)(g.Fragment,{children:[`Acme staging warehouse `,(0,g.jsx)(l,{variant:`outline`,className:`align-middle`,children:`Failed`})]}),description:`Example app · Development cloud · europe-west`,actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(o,{variant:`outline`,size:`sm`,children:`Retry`}),(0,g.jsx)(o,{variant:`outline`,size:`icon-sm`,"aria-label":`More`,children:(0,g.jsx)(n,{})})]}),children:(0,g.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`The warehouse's tables go here.`})})})}var S=e({PageHeaderWithKickerDescriptionActions:()=>C});function C(){return(0,g.jsx)(`div`,{className:`w-full rounded-lg border border-border bg-background`,children:(0,g.jsx)(f,{kicker:`Settings`,title:`Project preferences`,description:`Update project name, default branch, and visibility. Changes apply immediately.`,actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(o,{variant:`outline`,size:`sm`,children:`Cancel`}),(0,g.jsxs)(o,{size:`sm`,children:[(0,g.jsx)(i,{}),`Save changes`]})]}),children:(0,g.jsx)(`p`,{className:`text-[13px] text-muted-foreground`,children:`The settings form goes here.`})})})}var w=`import { useState } from "react"
import { Plus } from "lucide-react"
import { Page, PageTabs, ShellBreadcrumbs, type Crumb, type PageTab } from "@kitora/shell"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"

const TRAIL: readonly Crumb[] = [
  { id: "acme", label: "Acme", href: "#acme" },
  { id: "projects", label: "Projects" },
]

const TABS: readonly PageTab[] = [
  { id: "active", label: "Active", count: 12 },
  { id: "archived", label: "Archived", count: 4 },
  { id: "templates", label: "Templates" },
]

export function PageHeaderComposeProjectsHeader() {
  const [tab, setTab] = useState("active")
  return (
    <div className="w-full max-w-2xl rounded-lg border border-border bg-background">
      <Page.Root>
        <Page.Header tabs>
          <Page.Kicker>
            <ShellBreadcrumbs items={TRAIL} onNavigate={(_, e) => e.preventDefault()} />
          </Page.Kicker>
          <Page.Heading
            actions={
              <>
                <Button variant="outline" size="sm">
                  Import
                </Button>
                <Button size="sm">
                  <Plus />
                  New project
                </Button>
              </>
            }
          >
            <Page.Title className="flex flex-wrap items-center gap-2">
              Projects <Badge variant="secondary">12 active</Badge>
            </Page.Title>
            <Page.Description>Everything your team is shipping this quarter.</Page.Description>
          </Page.Heading>
          <div className="mt-2">
            <PageTabs
              tabs={TABS}
              active={tab}
              onSelect={(t, e) => {
                e.preventDefault()
                setTab(t.id)
              }}
            />
          </div>
        </Page.Header>
        <Page.Body>
          <p className="text-[13px] text-muted-foreground">Showing {TABS.find((t) => t.id === tab)?.label.toLowerCase()} projects.</p>
        </Page.Body>
      </Page.Root>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(w,()=>c(()=>import(`./compose-Dacsa47F.js`),[]));var T=`import { MoreHorizontal } from "lucide-react"
import { ShellPage } from "@kitora/shell"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"

export function PageHeaderOnANarrowRow() {
  return (
    <div className="w-[390px] max-w-full rounded-lg border border-border bg-background">
      <ShellPage
        kicker="Warehouses"
        title={<>Acme staging warehouse <Badge variant="outline" className="align-middle">Failed</Badge></>}
        description="Example app · Development cloud · europe-west"
        actions={
          <>
            <Button variant="outline" size="sm">Retry</Button>
            <Button variant="outline" size="icon-sm" aria-label="More"><MoreHorizontal /></Button>
          </>
        }
      >
        <p className="text-[13px] text-muted-foreground">The warehouse's tables go here.</p>
      </ShellPage>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(T,()=>c(()=>import(`./on-a-narrow-row-Bsjzzg4D.js`),[]));var E=`import { Save } from "lucide-react"
import { ShellPage } from "@kitora/shell"
import { Button } from "@kitora/ui/button"

export function PageHeaderWithKickerDescriptionActions() {
  return (
    <div className="w-full rounded-lg border border-border bg-background">
      <ShellPage
        kicker="Settings"
        title="Project preferences"
        description="Update project name, default branch, and visibility. Changes apply immediately."
        actions={
          <>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">
              <Save />
              Save changes
            </Button>
          </>
        }
      >
        <p className="text-[13px] text-muted-foreground">The settings form goes here.</p>
      </ShellPage>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>c(()=>import(`./with-kicker-description-actions-Df03eCi4.js`),[]));var D={"./demos/page-header/compose.tsx":m,"./demos/page-header/on-a-narrow-row.tsx":b,"./demos/page-header/with-kicker-description-actions.tsx":S},O={"./demos/page-header/compose.tsx":w,"./demos/page-header/on-a-narrow-row.tsx":T,"./demos/page-header/with-kicker-description-actions.tsx":E};export{D as modules,O as sources};