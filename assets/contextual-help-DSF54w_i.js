import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{F as n,R as r,Y as i,Z as ee}from"./data-grid-highlight-DY2hq4N8.js";import{t as a}from"./input-DrtfU4TP.js";import{Ai as o,Gc as s,K as c,Oc as l,Sn as u,Vc as d,_n as f,bn as p,hn as m,mn as te,ri as h,xn as ne}from"./index-C7oV_IYY.js";import{t as re}from"./badge-BbMODK30.js";import{t as g}from"./label-Dbmct8eQ.js";import{a as _,c as v,i as y,l as b,n as x,o as S,r as C,s as w,t as T,u as E}from"./contextual-help-_mvKUm7u.js";import{n as D}from"./data-grid-BMiJq0Ax.js";var O=e({ContextualHelpCompose:()=>N}),k=t(s(),1),A=d(),j=[{id:`s-1`,name:`Daily export`,help:`Runs every night at 02:00 in the workspace's time zone.`},{id:`s-2`,name:`Weekly report`,help:`Runs on Mondays and mails a summary to the owners.`}],M=n()([{id:`name`,header:`Schedule`,cell:e=>(0,A.jsxs)(`span`,{className:`inline-flex items-center gap-1`,children:[e.name,(0,A.jsx)(T,{label:`About ${e.name}`,title:e.name,links:[{label:`Schedules`,href:`https://example.com/docs/schedules`}],children:e.help})]})}]);function N(){let e=(0,k.useMemo)(()=>r({initial:j}),[]),[t,n]=(0,k.useState)(null);return(0,A.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-3`,children:[(0,A.jsx)(ee,{children:(0,A.jsx)(i,{adapter:e,children:(0,A.jsx)(D,{columns:M,useAdapterDefaults:!1,onRowClick:e=>n(e.name)})})}),(0,A.jsxs)(`p`,{className:`text-xs text-muted-foreground`,"data-testid":`row-opened`,children:[`Row opened: `,t??`none`]}),(0,A.jsxs)(te,{children:[(0,A.jsx)(u,{asChild:!0,children:(0,A.jsx)(h,{variant:`outline`,size:`sm`,children:`Open a sheet`})}),(0,A.jsxs)(f,{children:[(0,A.jsx)(p,{children:(0,A.jsx)(ne,{children:`New schedule`})}),(0,A.jsx)(m,{children:(0,A.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Time zone`,(0,A.jsx)(T,{label:`About the time zone`,title:`Time zone`,children:`The schedule follows daylight saving time in this zone.`})]})})]})]})]})}var P=e({ContextualHelpComposed:()=>ie}),F=[{name:`Queued`,text:`Waiting for a free worker.`},{name:`Running`,text:`Loading files now.`},{name:`Needs attention`,text:`The login was refused; enter it again.`}];function ie(){return(0,A.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Job status`,(0,A.jsxs)(v,{children:[(0,A.jsx)(E,{label:`About job states`}),(0,A.jsxs)(w,{width:`22rem`,children:[(0,A.jsx)(b,{children:`Job states`}),(0,A.jsx)(x,{children:(0,A.jsx)(`table`,{className:`w-full text-start text-xs`,children:(0,A.jsx)(`tbody`,{children:F.map(e=>(0,A.jsxs)(`tr`,{className:`border-t first:border-t-0`,children:[(0,A.jsx)(`th`,{scope:`row`,className:`py-1 pe-3 text-start font-medium whitespace-nowrap`,children:e.name}),(0,A.jsx)(`td`,{className:`py-1 text-muted-foreground`,children:e.text})]},e.name))})})}),(0,A.jsx)(S,{children:(0,A.jsx)(_,{href:`https://example.com/docs/jobs`,children:`How jobs run`})}),(0,A.jsx)(y,{children:(0,A.jsx)(C,{render:(0,A.jsx)(h,{size:`sm`,variant:`outline`}),children:`Got it`})})]})]})]})}var I=e({ContextualHelpControlled:()=>L});function L(){let[e,t]=(0,k.useState)(!1);return(0,A.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-6 text-sm`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(`span`,{className:`font-medium`,children:`Retention`}),(0,A.jsx)(T,{label:`About retention`,title:`Retention`,open:e,onOpenChange:t,closeButton:!0,arrow:!0,side:`bottom`,width:360,children:`Files older than this are moved to cold storage. Nothing is deleted.`}),(0,A.jsx)(h,{size:`sm`,variant:`outline`,onClick:()=>t(e=>!e),children:e?`Hide help`:`Show help`})]}),(0,A.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,A.jsx)(`span`,{className:`font-medium`,children:`Region`}),(0,A.jsx)(T,{label:`About region`,title:`Region`,openOnHover:!0,children:`Where the files are stored. Pick the one closest to your team.`})]})]})}var R=e({ContextualHelpCustomTrigger:()=>z});function z(){return(0,A.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-6 text-sm`,children:[(0,A.jsx)(T,{label:`About plans`,title:`Plans`,icon:(0,A.jsx)(o,{"aria-hidden":!0}),size:`sm`,children:`The plan sets how many seats and projects the workspace has.`}),(0,A.jsx)(T,{label:`What is a seat?`,title:`Seats`,trigger:(0,A.jsx)(`button`,{type:`button`,className:`text-primary underline underline-offset-2`,children:`What is a seat?`}),children:`One seat per person who can sign in. Guests do not take a seat.`}),(0,A.jsx)(T,{label:`About the Beta status`,title:`Beta`,trigger:(0,A.jsx)(re,{render:(0,A.jsx)(`button`,{type:`button`}),variant:`secondary`,children:`Beta`}),children:`Works today and may still change. Feedback goes to the team that builds it.`})]})}var B=e({ContextualHelpDefault:()=>V});function V(){return(0,A.jsxs)(`div`,{className:`flex w-full max-w-sm flex-col gap-1.5`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,A.jsx)(g,{htmlFor:`help-bucket`,children:`Bucket`}),(0,A.jsx)(T,{label:`About Bucket`,title:`Bucket`,sections:[{title:`What it is for`,body:`Exports of this workspace land here, one folder per day.`},{title:`Example`,body:(0,A.jsx)(`code`,{className:`rounded bg-muted px-1 font-mono text-xs`,children:`acme-exports`})},{title:`Cannot be changed later`,body:`Pick a new bucket and the old files stay where they are.`}],links:[{label:`Storage guide`,href:`https://example.com/docs/storage`},{label:`Workspace settings`,href:`/settings`}],children:`A storage bucket you own. The workspace writes to it and never deletes anything.`})]}),(0,A.jsx)(a,{id:`help-bucket`,placeholder:`acme-exports`})]})}var H=e({ContextualHelpLazy:()=>W}),U=(0,k.lazy)(()=>new Promise(e=>setTimeout(()=>e({default:()=>(0,A.jsx)(`p`,{children:`A destination is a warehouse the loaded files are copied into.`})}),800)));function W(){return(0,A.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Destination`,(0,A.jsx)(T,{label:`About destinations`,title:`Destination`,children:()=>(0,A.jsx)(k.Suspense,{fallback:(0,A.jsx)(x,{className:`text-muted-foreground`,children:`…`}),children:(0,A.jsx)(U,{})})}),(0,A.jsx)(T,{label:`More about destinations`,title:`Destination (library loading state)`,children:(0,A.jsx)(U,{})})]})}var G=e({ContextualHelpRtl:()=>K});function K(){return(0,A.jsxs)(c,{dir:`rtl`,className:`flex w-full max-w-sm flex-col gap-1.5`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,A.jsx)(g,{htmlFor:`help-rtl`,children:`الحاوية`}),(0,A.jsx)(T,{label:`حول الحاوية`,title:`الحاوية`,sections:[{title:`مثال`,body:`acme-exports`}],children:`حاوية تخزين تملكها. تكتب مساحة العمل الملفات فيها ولا تحذف شيئًا.`})]}),(0,A.jsx)(a,{id:`help-rtl`,placeholder:`acme-exports`})]})}var q=`import { useMemo, useState } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"
import { Button } from "@kitora/ui/button"
import { ContextualHelp } from "@kitora/ui/contextual-help"
import { Sheet, SheetBody, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@kitora/ui/sheet"

interface Schedule {
  id: string
  name: string
  help: string
}

const schedules: Schedule[] = [
  { id: "s-1", name: "Daily export", help: "Runs every night at 02:00 in the workspace's time zone." },
  { id: "s-2", name: "Weekly report", help: "Runs on Mondays and mails a summary to the owners." },
]

const columns = defineColumns<Schedule>()([
  {
    id: "name",
    header: "Schedule",
    cell: (r) => (
      <span className="inline-flex items-center gap-1">
        {r.name}
        <ContextualHelp label={\`About \${r.name}\`} title={r.name} links={[{ label: "Schedules", href: "https://example.com/docs/schedules" }]}>
          {r.help}
        </ContextualHelp>
      </span>
    ),
  },
])

// A help button inside a grid row that opens on click: a press on the button or inside the panel does not open the row.
// The same part inside a sheet: the panel portals above it.
export function ContextualHelpCompose() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: schedules }), [])
  const [opened, setOpened] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <DataGrid columns={columns} useAdapterDefaults={false} onRowClick={(r) => setOpened(r.name)} />
        </DataGridProvider>
      </DataGridUIProvider>
      <p className="text-xs text-muted-foreground" data-testid="row-opened">
        Row opened: {opened ?? "none"}
      </p>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm">
            Open a sheet
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>New schedule</SheetTitle>
          </SheetHeader>
          <SheetBody>
            <div className="flex items-center gap-1 text-sm font-medium">
              Time zone
              <ContextualHelp label="About the time zone" title="Time zone">
                The schedule follows daylight saving time in this zone.
              </ContextualHelp>
            </div>
          </SheetBody>
        </SheetContent>
      </Sheet>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>l(()=>import(`./compose-5Htc2NES.js`),[]));var J=`import { Button } from "@kitora/ui/button"
import { ContextualHelpBody, ContextualHelpClose, ContextualHelpFooter, ContextualHelpLink, ContextualHelpLinks, ContextualHelpPanel, ContextualHelpRoot, ContextualHelpTitle, ContextualHelpTrigger } from "@kitora/ui/contextual-help"

const STATES = [
  { name: "Queued", text: "Waiting for a free worker." },
  { name: "Running", text: "Loading files now." },
  { name: "Needs attention", text: "The login was refused; enter it again." },
]

// The parts compose any content: here a table of the states a badge can show, and a footer with an action.
export function ContextualHelpComposed() {
  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      Job status
      <ContextualHelpRoot>
        <ContextualHelpTrigger label="About job states" />
        <ContextualHelpPanel width="22rem">
          <ContextualHelpTitle>Job states</ContextualHelpTitle>
          <ContextualHelpBody>
            <table className="w-full text-start text-xs">
              <tbody>
                {STATES.map((s) => (
                  <tr key={s.name} className="border-t first:border-t-0">
                    <th scope="row" className="py-1 pe-3 text-start font-medium whitespace-nowrap">{s.name}</th>
                    <td className="py-1 text-muted-foreground">{s.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ContextualHelpBody>
          <ContextualHelpLinks>
            <ContextualHelpLink href="https://example.com/docs/jobs">How jobs run</ContextualHelpLink>
          </ContextualHelpLinks>
          <ContextualHelpFooter>
            <ContextualHelpClose render={<Button size="sm" variant="outline" />}>Got it</ContextualHelpClose>
          </ContextualHelpFooter>
        </ContextualHelpPanel>
      </ContextualHelpRoot>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(J,()=>l(()=>import(`./composed-lahc-22E.js`),[]));var Y=`import { useState } from "react"
import { Button } from "@kitora/ui/button"
import { ContextualHelp } from "@kitora/ui/contextual-help"

// Controlled open state, a close button, an arrow, a wider panel below the button, and tooltip-like opening on hover and
// keyboard focus (a click, Enter or Space still opens it, Escape closes it).
export function ContextualHelpControlled() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
      <div className="flex items-center gap-2">
        <span className="font-medium">Retention</span>
        <ContextualHelp label="About retention" title="Retention" open={open} onOpenChange={setOpen} closeButton arrow side="bottom" width={360}>
          Files older than this are moved to cold storage. Nothing is deleted.
        </ContextualHelp>
        <Button size="sm" variant="outline" onClick={() => setOpen((o) => !o)}>
          {open ? "Hide help" : "Show help"}
        </Button>
      </div>
      <div className="flex items-center gap-1">
        <span className="font-medium">Region</span>
        <ContextualHelp label="About region" title="Region" openOnHover>
          Where the files are stored. Pick the one closest to your team.
        </ContextualHelp>
      </div>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>l(()=>import(`./controlled-Di52cB1J.js`),[]));var X=`import { InfoIcon } from "lucide-react"
import { Badge } from "@kitora/ui/badge"
import { ContextualHelp } from "@kitora/ui/contextual-help"

// \`trigger\` takes any element: a text link names itself; an icon or a badge without its own text keeps \`label\` as its name.
export function ContextualHelpCustomTrigger() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
      <ContextualHelp label="About plans" title="Plans" icon={<InfoIcon aria-hidden />} size="sm">
        The plan sets how many seats and projects the workspace has.
      </ContextualHelp>
      <ContextualHelp
        label="What is a seat?"
        title="Seats"
        trigger={<button type="button" className="text-primary underline underline-offset-2">What is a seat?</button>}
      >
        One seat per person who can sign in. Guests do not take a seat.
      </ContextualHelp>
      <ContextualHelp label="About the Beta status" title="Beta" trigger={<Badge render={<button type="button" />} variant="secondary">Beta</Badge>}>
        Works today and may still change. Feedback goes to the team that builds it.
      </ContextualHelp>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(X,()=>l(()=>import(`./custom-trigger-DfUq27yz.js`),[]));var Z=`import { ContextualHelp } from "@kitora/ui/contextual-help"
import { Input } from "@kitora/ui/input"
import { Label } from "@kitora/ui/label"

export function ContextualHelpDefault() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <div className="flex items-center gap-1">
        <Label htmlFor="help-bucket">Bucket</Label>
        <ContextualHelp
          label="About Bucket"
          title="Bucket"
          sections={[
            { title: "What it is for", body: "Exports of this workspace land here, one folder per day." },
            { title: "Example", body: <code className="rounded bg-muted px-1 font-mono text-xs">acme-exports</code> },
            { title: "Cannot be changed later", body: "Pick a new bucket and the old files stay where they are." },
          ]}
          links={[
            { label: "Storage guide", href: "https://example.com/docs/storage" },
            { label: "Workspace settings", href: "/settings" },
          ]}
        >
          A storage bucket you own. The workspace writes to it and never deletes anything.
        </ContextualHelp>
      </div>
      <Input id="help-bucket" placeholder="acme-exports" />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>l(()=>import(`./default-wXNk_l4o.js`),[]));var Q=`import { lazy, Suspense } from "react"
import { ContextualHelp, ContextualHelpBody } from "@kitora/ui/contextual-help"

// A function child runs only on first open; a lazy child shows the loading state under the title until its module arrives.
const Glossary = lazy(
  () =>
    new Promise<{ default: () => React.JSX.Element }>((resolve) =>
      setTimeout(() => resolve({ default: () => <p>A destination is a warehouse the loaded files are copied into.</p> }), 800),
    ),
)

export function ContextualHelpLazy() {
  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      Destination
      <ContextualHelp label="About destinations" title="Destination">
        {() => (
          <Suspense fallback={<ContextualHelpBody className="text-muted-foreground">…</ContextualHelpBody>}>
            <Glossary />
          </Suspense>
        )}
      </ContextualHelp>
      <ContextualHelp label="More about destinations" title="Destination (library loading state)">
        <Glossary />
      </ContextualHelp>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>l(()=>import(`./lazy-DWEZQCir.js`),[]));var $=`import { DirectionProvider } from "@kitora/theme"
import { ContextualHelp } from "@kitora/ui/contextual-help"
import { Input } from "@kitora/ui/input"
import { Label } from "@kitora/ui/label"

// In a right-to-left app the panel's start is the right edge, so it still opens over the label it explains.
export function ContextualHelpRtl() {
  return (
    <DirectionProvider dir="rtl" className="flex w-full max-w-sm flex-col gap-1.5">
      <div className="flex items-center gap-1">
        <Label htmlFor="help-rtl">الحاوية</Label>
        <ContextualHelp label="حول الحاوية" title="الحاوية" sections={[{ title: "مثال", body: "acme-exports" }]}>
          حاوية تخزين تملكها. تكتب مساحة العمل الملفات فيها ولا تحذف شيئًا.
        </ContextualHelp>
      </div>
      <Input id="help-rtl" placeholder="acme-exports" />
    </DirectionProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>l(()=>import(`./rtl-1f52606l.js`),[]));var ae={"./demos/contextual-help/compose.tsx":O,"./demos/contextual-help/composed.tsx":P,"./demos/contextual-help/controlled.tsx":I,"./demos/contextual-help/custom-trigger.tsx":R,"./demos/contextual-help/default.tsx":B,"./demos/contextual-help/lazy.tsx":H,"./demos/contextual-help/rtl.tsx":G},oe={"./demos/contextual-help/compose.tsx":q,"./demos/contextual-help/composed.tsx":J,"./demos/contextual-help/controlled.tsx":Y,"./demos/contextual-help/custom-trigger.tsx":X,"./demos/contextual-help/default.tsx":Z,"./demos/contextual-help/lazy.tsx":Q,"./demos/contextual-help/rtl.tsx":$};export{ae as modules,oe as sources};