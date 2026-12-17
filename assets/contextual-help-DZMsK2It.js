import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{Ct as ee,Q as te,Y as n,xt as ne}from"./data-grid-highlight-CrXDEzdC.js";import{t as r}from"./input-PEJljbF6.js";import{K as i,Qc as a,Sn as o,Vi as s,_n as c,bn as l,hn as u,lr as re,mi as d,mn as ie,nl as ae,xn as oe,zc as f}from"./index-5_MGVkUx.js";import{t as se}from"./badge-DcjcUR3X.js";import{t as p}from"./label-yd8OgIxz.js";import{t as ce}from"./bulk-action-bar-D6fpIFGq.js";import{a as m,c as h,d as g,i as _,l as v,n as y,o as b,r as x,s as S,u as C}from"./contextual-help-BJppGZgc.js";import{t as w}from"./search-input-DXR3Ougg.js";import{n as T}from"./data-grid-BJetRcjc.js";var E=e({ContextualHelpAppDefaults:()=>k}),D=a(),O={contextualHelp:{side:`bottom`,width:`18rem`,closeButton:!0,labels:{close:`Fermer`,opensInNewTab:`(s'ouvre dans un nouvel onglet)`,loading:`Chargement…`}},searchInput:{placeholder:`Rechercher…`,labels:{clear:`Effacer la recherche`}},bulkActionBar:{labels:{toolbar:`Actions groupées`,selected:(e,t)=>t?`sélectionnés sur ${t}`:`sélectionnés`,announcement:(e,t)=>t?`${e} sur ${t} sélectionnés`:`${e} sélectionnés`,cleared:`Sélection effacée`,clear:`Effacer la sélection`,selectAll:e=>`Tout sélectionner (${e})`}}};function k(){return(0,D.jsx)(re,{...O,children:(0,D.jsxs)(`div`,{className:`flex w-full max-w-sm flex-col gap-3`,children:[(0,D.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,D.jsx)(p,{htmlFor:`defaults-bucket`,children:`Compartiment`}),(0,D.jsx)(y,{label:`À propos du compartiment`,title:`Compartiment`,links:[{label:`Guide du stockage`,href:`https://example.com/docs/storage`}],children:`Les exports de cet espace arrivent ici, un dossier par jour.`})]}),(0,D.jsx)(w,{id:`defaults-bucket`,"aria-label":`Compartiment`,defaultValue:`acme-exports`}),(0,D.jsxs)(`div`,{className:`flex items-center gap-1 text-sm`,children:[`Une aide avec ses propres réglages`,(0,D.jsx)(y,{label:`À propos des réglages`,title:`Réglages propres`,side:`top`,closeButton:!1,children:"`side` et `closeButton` passés ici l'emportent sur ceux du fournisseur."})]}),(0,D.jsx)(ce,{count:3,total:40,onClear:()=>{},onSelectAll:()=>{}})]})})}var A=e({ContextualHelpCompose:()=>P}),j=t(ae(),1),M=[{id:`s-1`,name:`Daily export`,help:`Runs every night at 02:00 in the workspace's time zone.`},{id:`s-2`,name:`Weekly report`,help:`Runs on Mondays and mails a summary to the owners.`}],N=n()([{id:`name`,header:`Schedule`,cell:e=>(0,D.jsxs)(`span`,{className:`inline-flex items-center gap-1`,children:[e.name,(0,D.jsx)(y,{label:`About ${e.name}`,title:e.name,links:[{label:`Schedules`,href:`https://example.com/docs/schedules`}],children:e.help})]})}]);function P(){let e=(0,j.useMemo)(()=>te({initial:M}),[]),[t,n]=(0,j.useState)(null);return(0,D.jsxs)(`div`,{className:`flex w-full max-w-md flex-col gap-3`,children:[(0,D.jsx)(ee,{children:(0,D.jsx)(ne,{adapter:e,children:(0,D.jsx)(T,{columns:N,useAdapterDefaults:!1,onRowClick:e=>n(e.name)})})}),(0,D.jsxs)(`p`,{className:`text-xs text-muted-foreground`,"data-testid":`row-opened`,children:[`Row opened: `,t??`none`]}),(0,D.jsxs)(ie,{children:[(0,D.jsx)(o,{asChild:!0,children:(0,D.jsx)(d,{variant:`outline`,size:`sm`,children:`Open a sheet`})}),(0,D.jsxs)(c,{children:[(0,D.jsx)(l,{children:(0,D.jsx)(oe,{children:`New schedule`})}),(0,D.jsx)(u,{children:(0,D.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Time zone`,(0,D.jsx)(y,{label:`About the time zone`,title:`Time zone`,children:`The schedule follows daylight saving time in this zone.`})]})})]})]})]})}var F=e({ContextualHelpComposed:()=>le}),I=[{name:`Queued`,text:`Waiting for a free worker.`},{name:`Running`,text:`Loading files now.`},{name:`Needs attention`,text:`The login was refused; enter it again.`}];function le(){return(0,D.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Job status`,(0,D.jsxs)(v,{children:[(0,D.jsx)(g,{label:`About job states`}),(0,D.jsxs)(h,{width:`22rem`,children:[(0,D.jsx)(C,{children:`Job states`}),(0,D.jsx)(x,{children:(0,D.jsx)(`table`,{className:`w-full text-start text-xs`,children:(0,D.jsx)(`tbody`,{children:I.map(e=>(0,D.jsxs)(`tr`,{className:`border-t first:border-t-0`,children:[(0,D.jsx)(`th`,{scope:`row`,className:`py-1 pe-3 text-start font-medium whitespace-nowrap`,children:e.name}),(0,D.jsx)(`td`,{className:`py-1 text-muted-foreground`,children:e.text})]},e.name))})})}),(0,D.jsx)(S,{children:(0,D.jsx)(b,{href:`https://example.com/docs/jobs`,children:`How jobs run`})}),(0,D.jsx)(m,{children:(0,D.jsx)(_,{render:(0,D.jsx)(d,{size:`sm`,variant:`outline`}),children:`Got it`})})]})]})]})}var L=e({ContextualHelpControlled:()=>R});function R(){let[e,t]=(0,j.useState)(!1);return(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-6 text-sm`,children:[(0,D.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,D.jsx)(`span`,{className:`font-medium`,children:`Retention`}),(0,D.jsx)(y,{label:`About retention`,title:`Retention`,open:e,onOpenChange:t,closeButton:!0,arrow:!0,side:`bottom`,width:360,children:`Files older than this are moved to cold storage. Nothing is deleted.`}),(0,D.jsx)(d,{size:`sm`,variant:`outline`,onClick:()=>t(e=>!e),children:e?`Hide help`:`Show help`})]}),(0,D.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,D.jsx)(`span`,{className:`font-medium`,children:`Region`}),(0,D.jsx)(y,{label:`About region`,title:`Region`,openOnHover:!0,children:`Where the files are stored. Pick the one closest to your team.`})]})]})}var z=e({ContextualHelpCustomTrigger:()=>B});function B(){return(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-6 text-sm`,children:[(0,D.jsx)(y,{label:`About plans`,title:`Plans`,icon:(0,D.jsx)(s,{"aria-hidden":!0}),size:`sm`,children:`The plan sets how many seats and projects the workspace has.`}),(0,D.jsx)(y,{label:`What is a seat?`,title:`Seats`,trigger:(0,D.jsx)(`button`,{type:`button`,className:`text-primary underline underline-offset-2`,children:`What is a seat?`}),children:`One seat per person who can sign in. Guests do not take a seat.`}),(0,D.jsx)(y,{label:`About the Beta status`,title:`Beta`,trigger:(0,D.jsx)(se,{render:(0,D.jsx)(`button`,{type:`button`}),variant:`secondary`,children:`Beta`}),children:`Works today and may still change. Feedback goes to the team that builds it.`})]})}var V=e({ContextualHelpDefault:()=>H});function H(){return(0,D.jsxs)(`div`,{className:`flex w-full max-w-sm flex-col gap-1.5`,children:[(0,D.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,D.jsx)(p,{htmlFor:`help-bucket`,children:`Bucket`}),(0,D.jsx)(y,{label:`About Bucket`,title:`Bucket`,sections:[{title:`What it is for`,body:`Exports of this workspace land here, one folder per day.`},{title:`Example`,body:(0,D.jsx)(`code`,{className:`rounded bg-muted px-1 font-mono text-xs`,children:`acme-exports`})},{title:`Cannot be changed later`,body:`Pick a new bucket and the old files stay where they are.`}],links:[{label:`Storage guide`,href:`https://example.com/docs/storage`},{label:`Workspace settings`,href:`/settings`}],children:`A storage bucket you own. The workspace writes to it and never deletes anything.`})]}),(0,D.jsx)(r,{id:`help-bucket`,placeholder:`acme-exports`})]})}var U=e({ContextualHelpLazy:()=>ue}),W=(0,j.lazy)(()=>new Promise(e=>setTimeout(()=>e({default:()=>(0,D.jsx)(`p`,{children:`A destination is a warehouse the loaded files are copied into.`})}),800)));function ue(){return(0,D.jsxs)(`div`,{className:`flex items-center gap-1 text-sm font-medium`,children:[`Destination`,(0,D.jsx)(y,{label:`About destinations`,title:`Destination`,children:()=>(0,D.jsx)(j.Suspense,{fallback:(0,D.jsx)(x,{className:`text-muted-foreground`,children:`…`}),children:(0,D.jsx)(W,{})})}),(0,D.jsx)(y,{label:`More about destinations`,title:`Destination (library loading state)`,children:(0,D.jsx)(W,{})})]})}var de=e({ContextualHelpLongPanel:()=>fe});function fe(){return(0,D.jsxs)(`div`,{className:`flex w-full max-w-sm flex-col gap-1.5`,children:[(0,D.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,D.jsx)(p,{htmlFor:`help-schedule`,children:`Schedule`}),(0,D.jsx)(y,{label:`About Schedule`,title:`Schedule`,maxHeight:`18rem`,sections:[{title:`What it is for`,body:`When the job copies new files from Acme's storage into the warehouse.`},{title:`How it works`,body:`At each time you pick, the job looks for files it has not copied yet, copies them in the order they were written and loads them. A run that is still busy when the next one is due is skipped, never doubled.`},{title:`Example`,body:(0,D.jsx)(`code`,{className:`rounded bg-muted px-1 font-mono text-xs`,children:`Every day at 02:00`})},{title:`Cannot be changed later`,body:`The first run decides where copying starts; a later schedule change keeps that start.`}],links:[{label:`Scheduling guide`,href:`https://example.com/docs/schedules`},{label:`Job settings`,href:`/settings`}],children:`How often the job runs. Times are in the workspace's time zone.`})]}),(0,D.jsx)(r,{id:`help-schedule`,placeholder:`Every day at 02:00`})]})}var pe=e({ContextualHelpRtl:()=>me});function me(){return(0,D.jsxs)(i,{dir:`rtl`,className:`flex w-full max-w-sm flex-col gap-1.5`,children:[(0,D.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,D.jsx)(p,{htmlFor:`help-rtl`,children:`الحاوية`}),(0,D.jsx)(y,{label:`حول الحاوية`,title:`الحاوية`,sections:[{title:`مثال`,body:`acme-exports`}],children:`حاوية تخزين تملكها. تكتب مساحة العمل الملفات فيها ولا تحذف شيئًا.`})]}),(0,D.jsx)(r,{id:`help-rtl`,placeholder:`acme-exports`})]})}var G=`import { BulkActionBar } from "@kitora/ui/bulk-action-bar"
import { ContextualHelp } from "@kitora/ui/contextual-help"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"
import { Label } from "@kitora/ui/label"
import { SearchInput } from "@kitora/ui/search-input"

// Set once at the app's root (module scope keeps each object stable): every help below opens below its button, 18rem
// wide, with a close button, and every part speaks French. A prop on one use still wins.
const FRENCH: UIDefaults = {
  contextualHelp: { side: "bottom", width: "18rem", closeButton: true, labels: { close: "Fermer", opensInNewTab: "(s'ouvre dans un nouvel onglet)", loading: "Chargement…" } },
  searchInput: { placeholder: "Rechercher…", labels: { clear: "Effacer la recherche" } },
  bulkActionBar: {
    labels: {
      toolbar: "Actions groupées",
      selected: (_count, total) => (total ? \`sélectionnés sur \${total}\` : "sélectionnés"),
      announcement: (count, total) => (total ? \`\${count} sur \${total} sélectionnés\` : \`\${count} sélectionnés\`),
      cleared: "Sélection effacée",
      clear: "Effacer la sélection",
      selectAll: (total) => \`Tout sélectionner (\${total})\`,
    },
  },
}

export function ContextualHelpAppDefaults() {
  return (
    <UIDefaultsProvider {...FRENCH}>
      <div className="flex w-full max-w-sm flex-col gap-3">
        <div className="flex items-center gap-1">
          <Label htmlFor="defaults-bucket">Compartiment</Label>
          <ContextualHelp label="À propos du compartiment" title="Compartiment" links={[{ label: "Guide du stockage", href: "https://example.com/docs/storage" }]}>
            Les exports de cet espace arrivent ici, un dossier par jour.
          </ContextualHelp>
        </div>
        <SearchInput id="defaults-bucket" aria-label="Compartiment" defaultValue="acme-exports" />
        <div className="flex items-center gap-1 text-sm">
          Une aide avec ses propres réglages
          <ContextualHelp label="À propos des réglages" title="Réglages propres" side="top" closeButton={false}>
            \`side\` et \`closeButton\` passés ici l'emportent sur ceux du fournisseur.
          </ContextualHelp>
        </div>
        <BulkActionBar count={3} total={40} onClear={() => {}} onSelectAll={() => {}} />
      </div>
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(G,()=>f(()=>import(`./app-defaults-BlCyYJdh.js`),[]));var K=`import { useMemo, useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(K,()=>f(()=>import(`./compose-C3P-xb_P.js`),[]));var q=`import { Button } from "@kitora/ui/button"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>f(()=>import(`./composed-Dfwu23Nz.js`),[]));var J=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(J,()=>f(()=>import(`./controlled-CM6sRG8W.js`),[]));var Y=`import { InfoIcon } from "lucide-react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>f(()=>import(`./custom-trigger-Bb-tIHlk.js`),[]));var X=`import { ContextualHelp } from "@kitora/ui/contextual-help"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(X,()=>f(()=>import(`./default-NKBCq69E2.js`),[]));var Z=`import { lazy, Suspense } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>f(()=>import(`./lazy-BPjSdS8N.js`),[]));var Q=`import { ContextualHelp } from "@kitora/ui/contextual-help"
import { Input } from "@kitora/ui/input"
import { Label } from "@kitora/ui/label"

// A help taller than its room scrolls inside itself and opens at its top: focus goes to the panel (named by its title),
// so the title and the first lines show; Tab then reaches the links.
export function ContextualHelpLongPanel() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <div className="flex items-center gap-1">
        <Label htmlFor="help-schedule">Schedule</Label>
        <ContextualHelp
          label="About Schedule"
          title="Schedule"
          maxHeight="18rem"
          sections={[
            { title: "What it is for", body: "When the job copies new files from Acme's storage into the warehouse." },
            { title: "How it works", body: "At each time you pick, the job looks for files it has not copied yet, copies them in the order they were written and loads them. A run that is still busy when the next one is due is skipped, never doubled." },
            { title: "Example", body: <code className="rounded bg-muted px-1 font-mono text-xs">Every day at 02:00</code> },
            { title: "Cannot be changed later", body: "The first run decides where copying starts; a later schedule change keeps that start." },
          ]}
          links={[
            { label: "Scheduling guide", href: "https://example.com/docs/schedules" },
            { label: "Job settings", href: "/settings" },
          ]}
        >
          How often the job runs. Times are in the workspace's time zone.
        </ContextualHelp>
      </div>
      <Input id="help-schedule" placeholder="Every day at 02:00" />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>f(()=>import(`./long-panel-CmvqB-RA.js`),[]));var $=`import { DirectionProvider } from "@kitora/theme"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>f(()=>import(`./rtl-Dg9zadST.js`),[]));var he={"./demos/contextual-help/app-defaults.tsx":E,"./demos/contextual-help/compose.tsx":A,"./demos/contextual-help/composed.tsx":F,"./demos/contextual-help/controlled.tsx":L,"./demos/contextual-help/custom-trigger.tsx":z,"./demos/contextual-help/default.tsx":V,"./demos/contextual-help/lazy.tsx":U,"./demos/contextual-help/long-panel.tsx":de,"./demos/contextual-help/rtl.tsx":pe},ge={"./demos/contextual-help/app-defaults.tsx":G,"./demos/contextual-help/compose.tsx":K,"./demos/contextual-help/composed.tsx":q,"./demos/contextual-help/controlled.tsx":J,"./demos/contextual-help/custom-trigger.tsx":Y,"./demos/contextual-help/default.tsx":X,"./demos/contextual-help/lazy.tsx":Z,"./demos/contextual-help/long-panel.tsx":Q,"./demos/contextual-help/rtl.tsx":$};export{he as modules,ge as sources};