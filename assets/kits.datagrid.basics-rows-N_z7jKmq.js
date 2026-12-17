import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-BjcktzW_.js";import{t as n}from"./archive-BQdH3LrQ.js";import{t as r}from"./arrow-right-Dg_2_q_y.js";import{Ct as i,D as a,E as o,J as s,Q as c,S as ee,T as l,Y as u,_ as d,_t as f,b as p,d as m,f as te,gt as ne,ht as re,vt as h,w as ie,wt as ae,x as oe,xt as g,y as se}from"./data-grid-highlight-DAP6wM_g.js";import{t as ce}from"./ellipsis-B5YBMnRv.js";import{s as le}from"./kit-docs-BxfkL8FS.js";import{t as ue}from"./grip-vertical-BuWBwReE.js";import{t as _}from"./pencil-BimIPzzy.js";import{t as de}from"./trash-2-CJc5e4hl.js";import{Bn as v,Gn as fe,Kn as pe,Ln as y,Qc as me,Wi as he,lr as ge,mi as _e,nl as ve,nr as b,qi as x,zc as S}from"./index-YT43GRdg.js";import{t as C}from"./segmented-control-BKp3PAbS.js";import{i as w}from"./open-key-Da_zvEMa.js";import{n as T}from"./data-grid-Bm3BPrzk.js";import{t as E}from"./data-grid-view-DsB-fv6N.js";import{t as D}from"./cards-layout-BgiQQ-Pw.js";import{t as O}from"./data-grid-pagination-C2jwRTw7.js";import{t as k}from"./data-grid-column-visibility-Cm3GFesy.js";import"./kit-gallery-CdCi00Sn.js";import{t as A}from"./example-DPrX31pq.js";var j=x(`flask-conical`,[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`,key:`18mbvz`}],[`path`,{d:`M6.453 15h11.094`,key:`3shlmq`}],[`path`,{d:`M8.5 2h7`,key:`csnxdl`}]]),M=e(ve(),1),N=me(),P=Array.from({length:23},(e,t)=>({id:String(t+1),name:`Item ${t+1}`})),F=u()([{id:`id`,header:`#`,cell:e=>e.id,size:60},{id:`name`,header:`Name`,cell:e=>e.name}]);function ye(){return(0,N.jsx)(i,{defaultPageSize:5,children:(0,N.jsxs)(g,{adapter:(0,M.useMemo)(()=>c({initial:P}),[]),children:[(0,N.jsx)(T,{columns:F,selectable:!1}),(0,N.jsx)(O,{pageSizeOptions:[5,10,20]})]})})}var I=`import { useMemo } from "react"
import { DataGrid, DataGridPagination, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"

interface Item {
  id: string
  name: string
}

const items: Item[] = Array.from({ length: 23 }, (_, i) => ({ id: String(i + 1), name: \`Item \${i + 1}\` }))

const columns = defineColumns<Item>()([
  { id: "id", header: "#", cell: (r) => r.id, size: 60 },
  { id: "name", header: "Name", cell: (r) => r.name },
])

/** Five rows a page; the pager reads the adapter's cursor and total count. */
export function PaginatedTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: items }), [])
  return (
    <DataGridUIProvider defaultPageSize={5}>
      <DataGridProvider adapter={adapter}>
        <DataGrid columns={columns} selectable={false} />
        <DataGridPagination pageSizeOptions={[5, 10, 20]} />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(I,()=>S(()=>import(`./pagination-D2a9sMqt.js`),[]));var be=[{id:`1`,name:`Grace Bennett`},{id:`2`,name:`Linus Whitfield`},{id:`3`,name:`Maya Chamberlain`}],xe=u()([{id:`name`,header:`Name`,cell:e=>e.name}]);function Se(){let{selectedIds:e}=ae();return(0,N.jsxs)(`p`,{className:`mt-2 text-xs text-muted-foreground`,children:[`Selected: `,e.length?e.join(`, `):`none`]})}function Ce(){return(0,N.jsx)(i,{children:(0,N.jsxs)(g,{adapter:(0,M.useMemo)(()=>c({initial:be}),[]),children:[(0,N.jsx)(T,{columns:xe,selectable:!0}),(0,N.jsx)(Se,{})]})})}var L=`import { useMemo } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns, useDataGridUI } from "@kitora/datagrid"

interface Person {
  id: string
  name: string
}

const people: Person[] = [
  { id: "1", name: "Grace Bennett" },
  { id: "2", name: "Linus Whitfield" },
  { id: "3", name: "Maya Chamberlain" },
]

const columns = defineColumns<Person>()([{ id: "name", header: "Name", cell: (r) => r.name }])

/** Any component under the providers can read the selection. */
function Selected() {
  const { selectedIds } = useDataGridUI()
  return <p className="mt-2 text-xs text-muted-foreground">Selected: {selectedIds.length ? selectedIds.join(", ") : "none"}</p>
}

export function SelectionTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: people }), [])
  return (
    <DataGridUIProvider>
      <DataGridProvider adapter={adapter}>
        <DataGrid columns={columns} selectable />
        <Selected />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(L,()=>S(()=>import(`./selection-awmrBZ-3.js`),[]));var we=[{id:`1`,name:`Grace Bennett`,email:`grace@example.com`,team:`Platform`},{id:`2`,name:`Linus Whitfield`,email:`linus@example.com`,team:`Design`}],R=u()([{id:`name`,header:`Name`,cell:e=>e.name,meta:{hideable:!1}},{id:`email`,header:`Email`,cell:e=>e.email},{id:`team`,header:`Team`,cell:e=>e.team}]);function Te(){return(0,N.jsx)(i,{defaultHiddenColumns:[`email`],children:(0,N.jsxs)(g,{adapter:(0,M.useMemo)(()=>c({initial:we}),[]),children:[(0,N.jsx)(k,{columns:R}),(0,N.jsx)(T,{columns:R,selectable:!1,className:`mt-2`})]})})}var z=`import { useMemo } from "react"
import { DataGrid, DataGridColumnVisibility, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"

interface Person {
  id: string
  name: string
  email: string
  team: string
}

const people: Person[] = [
  { id: "1", name: "Grace Bennett", email: "grace@example.com", team: "Platform" },
  { id: "2", name: "Linus Whitfield", email: "linus@example.com", team: "Design" },
]

// \`hideable: false\` keeps a column out of the menu.
const columns = defineColumns<Person>()([
  { id: "name", header: "Name", cell: (r) => r.name, meta: { hideable: false } },
  { id: "email", header: "Email", cell: (r) => r.email },
  { id: "team", header: "Team", cell: (r) => r.team },
])

export function ColumnsTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: people }), [])
  return (
    <DataGridUIProvider defaultHiddenColumns={["email"]}>
      <DataGridProvider adapter={adapter}>
        <DataGridColumnVisibility columns={columns} />
        <DataGrid columns={columns} selectable={false} className="mt-2" />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(z,()=>S(()=>import(`./columns-DYLdSwo_.js`),[]));var B=[{id:`1`,title:`Write the release notes`},{id:`2`,title:`Review the pricing page`},{id:`3`,title:`Book the team offsite`}],Ee=u()([{id:`title`,header:`Task`,cell:e=>e.title}]),De=[D({enableRowReorder:!0,dragHandle:`none`,minCardWidth:`10rem`,footer:e=>(0,N.jsxs)(w,{rowId:e.id,className:`inline-flex items-center gap-1 text-xs text-muted-foreground`,children:[(0,N.jsx)(ue,{className:`size-3.5`}),` Move`]})})];function Oe(){return(0,N.jsx)(i,{defaultLayoutId:`cards`,children:(0,N.jsx)(g,{adapter:(0,M.useMemo)(()=>c({initial:B}),[]),children:(0,N.jsx)(E,{columns:Ee,layouts:De})})})}var V=`import { useMemo } from "react"
import { GripVertical } from "lucide-react"
import { DataGridProvider, DataGridRowDragHandle, DataGridUIProvider, DataGridView, cardsLayout, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"

interface Task {
  id: string
  title: string
}

const tasks: Task[] = [
  { id: "1", title: "Write the release notes" },
  { id: "2", title: "Review the pricing page" },
  { id: "3", title: "Book the team offsite" },
]

const columns = defineColumns<Task>()([{ id: "title", header: "Task", cell: (r) => r.title }])

// dragHandle: "none" leaves the grip to you; only a DataGridRowDragHandle starts a drag (Space + arrows on the keyboard).
const layouts = [
  cardsLayout<Task>({
    enableRowReorder: true,
    dragHandle: "none",
    minCardWidth: "10rem",
    footer: (r) => (
      <DataGridRowDragHandle rowId={r.id} className="inline-flex items-center gap-1 text-xs text-muted-foreground">
        <GripVertical className="size-3.5" /> Move
      </DataGridRowDragHandle>
    ),
  }),
]

export function DragHandleCards() {
  // createInMemoryAdapter implements moveRow, so the cards reorder in place.
  const adapter = useMemo(() => createInMemoryAdapter({ initial: tasks }), [])
  return (
    <DataGridUIProvider defaultLayoutId="cards">
      <DataGridProvider adapter={adapter}>
        <DataGridView<Task> columns={columns} layouts={layouts} />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(V,()=>S(()=>import(`./drag-handle-tT2Qg04I.js`),[]));function ke(){let[e,t]=(0,M.useState)(`No action yet`),[r,i]=(0,M.useState)(!1),o=[{label:`Edit`,icon:_,tooltip:`Edit invoice`,onAction:()=>t(`Edit INV-1042`)},{label:`Archive`,icon:n,tooltip:`Archive invoice`,description:`Hidden from the list; nothing is deleted.`,onAction:()=>t(`Archived INV-1042`)},{label:`Delete`,icon:de,destructive:!0,description:`Gone for good once you confirm.`,confirm:{title:`Delete INV-1042?`,message:`This cannot be undone.`,confirmLabel:`Delete`,destructive:!0,onConfirm:()=>t(`Deleted INV-1042`)}}];return(0,N.jsxs)(`div`,{className:`space-y-2 text-sm`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between rounded border border-border px-2 py-1`,children:[(0,N.jsx)(`span`,{children:`INV-1042 · Acme Corp`}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,N.jsx)(l,{actions:o}),(0,N.jsx)(se,{actions:o,ariaLabel:`More actions for INV-1042`})]})]}),(0,N.jsx)(`button`,{type:`button`,className:`h-7 rounded border border-border px-2 text-xs`,onClick:()=>i(!0),children:`Void all drafts…`}),(0,N.jsx)(a,{open:r,onOpenChange:i,title:`Void all drafts?`,message:`Every draft invoice is voided.`,confirmLabel:`Void`,destructive:!0,onConfirm:()=>t(`Voided all drafts`)}),(0,N.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:e})]})}var H=`import { useState } from "react"
import { Archive, Pencil, Trash2 } from "lucide-react"
import { ConfirmDialog, RowActionButtons, RowActionsMenu, type ActionItem } from "@kitora/datagrid"

/** The same ActionItem list drives the inline icon strip, the ellipsis menu (each item's \`description\` as a line under its label), and a \`confirm\` step before a destructive one. */
export function RowActions() {
  const [log, setLog] = useState("No action yet")
  const [confirmOpen, setConfirmOpen] = useState(false)

  const actions: ActionItem[] = [
    { label: "Edit", icon: Pencil, tooltip: "Edit invoice", onAction: () => setLog("Edit INV-1042") },
    { label: "Archive", icon: Archive, tooltip: "Archive invoice", description: "Hidden from the list; nothing is deleted.", onAction: () => setLog("Archived INV-1042") },
    { label: "Delete", icon: Trash2, destructive: true, description: "Gone for good once you confirm.", confirm: { title: "Delete INV-1042?", message: "This cannot be undone.", confirmLabel: "Delete", destructive: true, onConfirm: () => setLog("Deleted INV-1042") } },
  ]

  return (
    <div className="space-y-2 text-sm">
      <div className="flex items-center justify-between rounded border border-border px-2 py-1">
        <span>INV-1042 · Acme Corp</span>
        <div className="flex items-center gap-1">
          <RowActionButtons actions={actions} />
          <RowActionsMenu actions={actions} ariaLabel="More actions for INV-1042" />
        </div>
      </div>
      <button type="button" className="h-7 rounded border border-border px-2 text-xs" onClick={() => setConfirmOpen(true)}>
        Void all drafts…
      </button>
      {/* ConfirmDialog on its own, for a toolbar button that is not a row action. */}
      <ConfirmDialog open={confirmOpen} onOpenChange={setConfirmOpen} title="Void all drafts?" message="Every draft invoice is voided." confirmLabel="Void" destructive onConfirm={() => setLog("Voided all drafts")} />
      <p className="text-xs text-muted-foreground">{log}</p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(H,()=>S(()=>import(`./row-actions-DOJKRYlx.js`),[]));var Ae=[{id:`C-01`,first:`Grace`,last:`Bennett`,street:`1 Demo Street`,city:`Sampleton`,email:`grace@example.com`,plan:`Pro`},{id:`C-02`,first:`Linus`,last:`Whitfield`,street:`22 Example Road`,city:`Placeville`,email:`linus@example.com`,plan:`Free`},{id:`C-03`,first:`Maya`,last:`Chamberlain`,street:`3 Test Lane`,city:`Mockford`,email:`maya@example.com`,plan:`Team`}],U=u()([{id:`id`,header:`ID`,cell:e=>(0,N.jsx)(`span`,{className:`font-mono text-xs`,children:e.id}),meta:{hideable:!1}},{id:`first`,header:`First`,cell:e=>e.first},{id:`last`,header:`Last`,cell:e=>e.last},{id:`street`,header:`Street`,cell:e=>e.street},{id:`city`,header:`City`,cell:e=>e.city},{id:`email`,header:`Email`,cell:e=>e.email},{id:`plan`,header:`Plan`,cell:e=>e.plan}]),je=s()([{id:`name`,header:`Name`,children:[`first`,`last`]},{id:`contact`,header:`Contact`,description:`Where to reach the person`,children:[{id:`address`,header:`Address`,children:[`street`,`city`]},`email`]}]);function Me(){return(0,N.jsx)(i,{children:(0,N.jsxs)(g,{adapter:(0,M.useMemo)(()=>c({initial:Ae}),[]),children:[(0,N.jsx)(k,{columns:U}),(0,N.jsx)(T,{columns:U,columnGroups:je,selectable:!1,className:`mt-2`})]})})}var W=`import { useMemo } from "react"
import { DataGrid, DataGridColumnVisibility, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumnGroups, defineColumns } from "@kitora/datagrid"

interface Contact {
  id: string
  first: string
  last: string
  street: string
  city: string
  email: string
  plan: string
}

const contacts: Contact[] = [
  { id: "C-01", first: "Grace", last: "Bennett", street: "1 Demo Street", city: "Sampleton", email: "grace@example.com", plan: "Pro" },
  { id: "C-02", first: "Linus", last: "Whitfield", street: "22 Example Road", city: "Placeville", email: "linus@example.com", plan: "Free" },
  { id: "C-03", first: "Maya", last: "Chamberlain", street: "3 Test Lane", city: "Mockford", email: "maya@example.com", plan: "Team" },
]

const columns = defineColumns<Contact>()([
  { id: "id", header: "ID", cell: (r) => <span className="font-mono text-xs">{r.id}</span>, meta: { hideable: false } },
  { id: "first", header: "First", cell: (r) => r.first },
  { id: "last", header: "Last", cell: (r) => r.last },
  { id: "street", header: "Street", cell: (r) => r.street },
  { id: "city", header: "City", cell: (r) => r.city },
  { id: "email", header: "Email", cell: (r) => r.email },
  { id: "plan", header: "Plan", cell: (r) => r.plan },
])

// Groups nest; leaves are column ids, typed from \`columns\`. A column can be dragged only within its group.
const groups = defineColumnGroups<typeof columns>()([
  { id: "name", header: "Name", children: ["first", "last"] },
  {
    id: "contact",
    header: "Contact",
    description: "Where to reach the person",
    children: [{ id: "address", header: "Address", children: ["street", "city"] }, "email"],
  },
])

export function HeaderGroupsTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: contacts }), [])
  return (
    <DataGridUIProvider>
      <DataGridProvider adapter={adapter}>
        <DataGridColumnVisibility columns={columns} />
        <DataGrid columns={columns} columnGroups={groups} selectable={false} className="mt-2" />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(W,()=>S(()=>import(`./header-groups-BEHfUZ9Z.js`),[]));var Ne=[{id:`S-01`,name:`Acme storefront`,kind:`Shop`},{id:`S-02`,name:`Acme ads account`,kind:`Ads`},{id:`S-03`,name:`Widgets warehouse`,kind:`Warehouse`}],Pe=u()([{id:`name`,header:`Source`,cell:e=>e.name},{id:`kind`,header:`Kind`,cell:e=>e.kind}]);function Fe(){let e=(0,M.useMemo)(()=>c({initial:Ne}),[]),[t,a]=(0,M.useState)(`No action yet`),o=e=>[{label:`Open`,icon:r,onAction:()=>a(`Open ${e.name}`)},{label:`Open system users (${e.name} business settings, shared with every workspace)`,icon:j,onAction:()=>a(`Open system users of ${e.name}`)},{label:`Test the connection`,onAction:()=>a(`Test ${e.name}`)},{label:`Edit`,icon:_,onAction:()=>a(`Edit ${e.name}`)},{label:`Archive`,icon:n,destructive:!0,disabled:!0,description:`Used by 1 job; remove it from the job first.`,onAction:()=>{}}];return(0,N.jsxs)(`div`,{className:`space-y-2`,children:[(0,N.jsx)(i,{children:(0,N.jsx)(g,{adapter:e,children:(0,N.jsx)(T,{columns:Pe,selectable:!1,rightMenuActions:o,contextMenuActions:o})})}),(0,N.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:t})]})}var G=`import { useMemo, useState } from "react"
import { Archive, ArrowRight, FlaskConical, Pencil } from "lucide-react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns, type ActionItem } from "@kitora/datagrid"

interface Source {
  id: string
  name: string
  kind: string
}

const sources: Source[] = [
  { id: "S-01", name: "Acme storefront", kind: "Shop" },
  { id: "S-02", name: "Acme ads account", kind: "Ads" },
  { id: "S-03", name: "Widgets warehouse", kind: "Warehouse" },
]

const columns = defineColumns<Source>()([
  { id: "name", header: "Source", cell: (r) => r.name },
  { id: "kind", header: "Kind", cell: (r) => r.kind },
])

/**
 * A row menu whose labels the app cannot know in advance: each label stays on one line, the menu grows to the longest one
 * up to its limit, and a label past it is cut with its whole text in a tooltip on hover and on the keyboard highlight.
 * Items without an icon line up with the ones that have one; a disabled item says why in its description. Right-click a
 * row for the same items in the context menu.
 */
export function RowMenuLabelsTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: sources }), [])
  const [log, setLog] = useState("No action yet")
  const actions = (row: Source): ActionItem[] => [
    { label: "Open", icon: ArrowRight, onAction: () => setLog(\`Open \${row.name}\`) },
    { label: \`Open system users (\${row.name} business settings, shared with every workspace)\`, icon: FlaskConical, onAction: () => setLog(\`Open system users of \${row.name}\`) },
    { label: "Test the connection", onAction: () => setLog(\`Test \${row.name}\`) },
    { label: "Edit", icon: Pencil, onAction: () => setLog(\`Edit \${row.name}\`) },
    { label: "Archive", icon: Archive, destructive: true, disabled: true, description: "Used by 1 job; remove it from the job first.", onAction: () => {} },
  ]
  return (
    <div className="space-y-2">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <DataGrid columns={columns} selectable={false} rightMenuActions={actions} contextMenuActions={actions} />
        </DataGridProvider>
      </DataGridUIProvider>
      <p className="text-xs text-muted-foreground">{log}</p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(G,()=>S(()=>import(`./row-menu-labels-AVSRpfS-.js`),[]));var Ie=[{id:`J-01`,name:`Acme orders`,keptIn:`acme-files`,loadedInto:`Warehouse`,holds:12},{id:`J-02`,name:`Widgets stock`,keptIn:`widgets-files`,loadedInto:`Warehouse`,holds:4},{id:`J-03`,name:`Demo ads`,keptIn:`demo-files`,loadedInto:`Reports`,holds:31}],K=u()([{id:`name`,header:`Job`,cell:e=>e.name,meta:{sortFieldId:`name`,hideable:!1}},{id:`keptIn`,header:`Files kept in`,cell:e=>(0,N.jsx)(`span`,{className:`font-mono text-xs`,children:e.keptIn}),meta:{sortFieldId:`keptIn`,description:`The storage folder where the job keeps the files it copies.`}},{id:`loadedInto`,header:`Loaded into`,cell:e=>e.loadedInto,meta:{description:`Where the job loads each file once it is copied. This column does not sort, so its label takes the keyboard focus.`}},{id:`holds`,header:`Holds`,cell:e=>e.holds,meta:{sortFieldId:`holds`,align:`end`,description:(0,N.jsxs)(N.Fragment,{children:[`How many files wait to be loaded. `,(0,N.jsx)(`strong`,{children:`0`}),` means the job is up to date.`]})}}]),Le=s()([{id:`where`,header:`Where`,description:`Where the files are kept and where they go.`,children:[`keptIn`,`loadedInto`]}]);function Re(){return(0,N.jsx)(i,{children:(0,N.jsxs)(g,{adapter:(0,M.useMemo)(()=>c({initial:Ie}),[]),children:[(0,N.jsx)(k,{columns:K}),(0,N.jsx)(T,{columns:K,columnGroups:Le,selectable:!1,className:`mt-2`})]})})}var q=`import { useMemo } from "react"
import { DataGrid, DataGridColumnVisibility, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumnGroups, defineColumns } from "@kitora/datagrid"

interface Job {
  id: string
  name: string
  keptIn: string
  loadedInto: string
  holds: number
}

const jobs: Job[] = [
  { id: "J-01", name: "Acme orders", keptIn: "acme-files", loadedInto: "Warehouse", holds: 12 },
  { id: "J-02", name: "Widgets stock", keptIn: "widgets-files", loadedInto: "Warehouse", holds: 4 },
  { id: "J-03", name: "Demo ads", keptIn: "demo-files", loadedInto: "Reports", holds: 31 },
]

// \`meta.description\` says what a column means: a tooltip on hover and on keyboard focus of the header's label, read by a
// screen reader with the header, shown at the top of the column menu (the touch path) and under the name in Columns.
const columns = defineColumns<Job>()([
  { id: "name", header: "Job", cell: (r) => r.name, meta: { sortFieldId: "name", hideable: false } },
  { id: "keptIn", header: "Files kept in", cell: (r) => <span className="font-mono text-xs">{r.keptIn}</span>, meta: { sortFieldId: "keptIn", description: "The storage folder where the job keeps the files it copies." } },
  { id: "loadedInto", header: "Loaded into", cell: (r) => r.loadedInto, meta: { description: "Where the job loads each file once it is copied. This column does not sort, so its label takes the keyboard focus." } },
  {
    id: "holds",
    header: "Holds",
    cell: (r) => r.holds,
    meta: {
      sortFieldId: "holds",
      align: "end",
      description: (
        <>
          How many files wait to be loaded. <strong>0</strong> means the job is up to date.
        </>
      ),
    },
  },
])

const groups = defineColumnGroups<typeof columns>()([
  { id: "where", header: "Where", description: "Where the files are kept and where they go.", children: ["keptIn", "loadedInto"] },
])

export function ColumnDescriptionsTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: jobs }), [])
  return (
    <DataGridUIProvider>
      <DataGridProvider adapter={adapter}>
        <DataGridColumnVisibility columns={columns} />
        <DataGrid columns={columns} columnGroups={groups} selectable={false} className="mt-2" />
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(q,()=>S(()=>import(`./column-descriptions-y_nsBl4v.js`),[]));var ze=[{id:`W-1`,name:`Acme sprocket`,owner:`alice`,stock:12},{id:`W-2`,name:`Demo bracket`,owner:`bob`,stock:0},{id:`W-3`,name:`Widget hinge`,owner:`alice`,stock:31}],J=u()([{id:`name`,header:`Widget`,cell:e=>e.name,meta:{sortFieldId:`name`,hideable:!1}},{id:`owner`,header:`Owner`,cell:e=>e.owner,meta:{sortFieldId:`owner`,help:{body:`The person who answers for the widget: its stock, its price and its questions.`,sections:[{title:`Who can change it`,body:`An admin, or the owner handing it on.`}],links:[{label:`Ownership guide`,href:`https://example.com/docs/owners`}]}}},{id:`stock`,header:`Stock`,cell:e=>e.stock,meta:{sortFieldId:`stock`,align:`end`,description:`Units on the shelf right now. 0 means it is sold out.`}}]),Be=[{value:`tooltip`,label:`Tooltip`},{value:`help`,label:`Help`},{value:`both`,label:`Both`}];function Ve(){let e=(0,M.useMemo)(()=>c({initial:ze}),[]),[t,n]=(0,M.useState)(`help`);return(0,N.jsx)(i,{columnMeaning:t,children:(0,N.jsx)(g,{adapter:e,children:(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(C,{semantics:`radio`,size:`xs`,options:Be,value:t,onValueChange:n,"aria-label":`A description shows as`}),(0,N.jsx)(k,{columns:J})]}),(0,N.jsx)(T,{columns:J,selectable:!1})]})})})}var Y=`import { useMemo, useState } from "react"
import { DataGrid, DataGridColumnVisibility, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns, type DataGridColumnMeaning } from "@kitora/datagrid"
import { SegmentedControl, type SegmentedControlOption } from "@kitora/ui/segmented-control"

interface Widget {
  id: string
  name: string
  owner: string
  stock: number
}

const widgets: Widget[] = [
  { id: "W-1", name: "Acme sprocket", owner: "alice", stock: 12 },
  { id: "W-2", name: "Demo bracket", owner: "bob", stock: 0 },
  { id: "W-3", name: "Widget hinge", owner: "alice", stock: 31 },
]

// \`meta.help\` is the same plain data a form field's \`help\` takes (title, body, sections, links), or a node: a "?" beside
// the header's label opens it, its own tab stop after the sort button. \`meta.description\` keeps working; \`columnMeaning\`
// picks the form it takes ("tooltip", "help" or "both"), here on the provider for every grid inside.
const columns = defineColumns<Widget>()([
  { id: "name", header: "Widget", cell: (r) => r.name, meta: { sortFieldId: "name", hideable: false } },
  {
    id: "owner",
    header: "Owner",
    cell: (r) => r.owner,
    meta: {
      sortFieldId: "owner",
      help: {
        body: "The person who answers for the widget: its stock, its price and its questions.",
        sections: [{ title: "Who can change it", body: "An admin, or the owner handing it on." }],
        links: [{ label: "Ownership guide", href: "https://example.com/docs/owners" }],
      },
    },
  },
  { id: "stock", header: "Stock", cell: (r) => r.stock, meta: { sortFieldId: "stock", align: "end", description: "Units on the shelf right now. 0 means it is sold out." } },
])

const MEANINGS: readonly SegmentedControlOption<DataGridColumnMeaning>[] = [
  { value: "tooltip", label: "Tooltip" },
  { value: "help", label: "Help" },
  { value: "both", label: "Both" },
]

export function ColumnHelpTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: widgets }), [])
  const [meaning, setMeaning] = useState<DataGridColumnMeaning>("help")
  return (
    <DataGridUIProvider columnMeaning={meaning}>
      <DataGridProvider adapter={adapter}>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <SegmentedControl semantics="radio" size="xs" options={MEANINGS} value={meaning} onValueChange={setMeaning} aria-label="A description shows as" />
            <DataGridColumnVisibility columns={columns} />
          </div>
          <DataGrid columns={columns} selectable={false} />
        </div>
      </DataGridProvider>
    </DataGridUIProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>S(()=>import(`./column-help--WPgwaRW.js`),[]));var He=[{id:`acme`,name:`Acme storefront`,plan:`Growth`},{id:`widgets`,name:`Widgets Inc`,plan:`Starter`}],X=[{label:`Rename`,icon:_,onAction:()=>{}},{label:`Archive`,icon:n,onAction:()=>{},description:`Hidden from every list; nothing is deleted`}],Z={body:`The storefront the row is about, as its owner named it.`,links:[{label:`Naming a shop`,href:`https://example.com/docs/shops`}]};function Ue(){let e=h((0,M.useId)(),`plan`),t=oe(X),n=d({description:void 0,help:Z,title:`Shop`,meaning:`help`});return(0,N.jsxs)(`div`,{className:`overflow-hidden rounded-md border`,children:[(0,N.jsxs)(`table`,{className:`w-full text-[13px]`,children:[(0,N.jsx)(`thead`,{className:`bg-muted/40 text-start text-[12px] text-muted-foreground`,children:(0,N.jsxs)(`tr`,{children:[(0,N.jsx)(`th`,{className:`px-3 py-2 text-start font-medium`,children:(0,N.jsxs)(`span`,{className:`inline-flex items-center gap-1`,children:[`Shop`,n.help?(0,N.jsx)(m,{help:n.help,name:`About Shop`}):null,(0,N.jsxs)(y,{children:[(0,N.jsx)(b,{"aria-label":`Column options for Shop`,className:`ms-1 grid size-4 place-items-center rounded text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,children:(0,N.jsx)(he,{className:`size-3`})}),(0,N.jsx)(v,{align:`start`,className:`min-w-40 p-0.5`,children:(0,N.jsx)(te,{description:void 0,help:Z})})]})]})}),(0,N.jsx)(`th`,{className:`px-3 py-2 text-start font-medium`,"aria-describedby":e,children:(0,N.jsx)(ne,{description:`The billing plan the shop pays for this month.`,descriptionId:e,render:(0,N.jsx)(`span`,{tabIndex:0,className:re}),children:`Plan`})}),(0,N.jsx)(`th`,{className:`w-10`,"aria-label":`Actions`})]})}),(0,N.jsx)(`tbody`,{children:He.map(e=>(0,N.jsxs)(`tr`,{className:`border-t`,children:[(0,N.jsx)(`td`,{className:`px-3 py-1.5`,children:e.name}),(0,N.jsx)(`td`,{className:`px-3 py-1.5`,children:e.plan}),(0,N.jsx)(`td`,{className:`px-1 py-1`,children:(0,N.jsxs)(y,{children:[(0,N.jsx)(o,{label:`Actions for ${e.name}`,children:(0,N.jsx)(b,{"aria-label":`Actions for ${e.name}`,className:`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,children:(0,N.jsx)(ce,{className:`size-4`})})}),(0,N.jsx)(v,{align:`end`,children:X.map(e=>(0,N.jsx)(fe,{className:ie(ee(e)),children:(0,N.jsx)(p,{action:e,inset:t,description:(e,t)=>(0,N.jsx)(pe,{className:t,children:e})})},e.label))})]})})]},e.id))})]}),(0,N.jsx)(f,{items:[{id:e,description:`The billing plan the shop pays for this month.`}]})]})}var Q=`import { Archive, ChevronDown, MoreHorizontal, Pencil } from "lucide-react"
import { useId } from "react"
import { anyActionIcon, COLUMN_DESCRIPTION_LABEL_CLASS, ColumnDescriptions, ColumnDescriptionTip, ColumnHelpButton, ColumnMeaningBlock, columnDescriptionId, DataGridHint, hasActionDescription, resolveColumnMeaning, RowActionContent, rowActionItemClass, type ActionItem, type DataGridColumnHelp } from "@kitora/datagrid"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuItemDescription, DropdownMenuTrigger } from "@kitora/ui/dropdown-menu"

const ROWS = [
  { id: "acme", name: "Acme storefront", plan: "Growth" },
  { id: "widgets", name: "Widgets Inc", plan: "Starter" },
]

const ACTIONS: ActionItem[] = [
  { label: "Rename", icon: Pencil, onAction: () => {} },
  { label: "Archive", icon: Archive, onAction: () => {}, description: "Hidden from every list; nothing is deleted" },
]

const SHOP_HELP: DataGridColumnHelp = {
  body: "The storefront the row is about, as its owner named it.",
  links: [{ label: "Naming a shop", href: "https://example.com/docs/shops" }],
}

/**
 * The parts the grid draws its headers and row menus with, in a table of your own: a header label whose description
 * shows in a tooltip on hover and keyboard focus (ColumnDescriptionTip, with the hidden texts in ColumnDescriptions), a
 * header's "?" help (resolveColumnMeaning and ColumnHelpButton) with the same text at the top of its menu
 * (ColumnMeaningBlock), an icon button named by the grid's tooltip (DataGridHint) and a row menu item laid out like the
 * grid's (RowActionContent).
 */
export function OwnPartsTable() {
  const gridId = useId()
  const planId = columnDescriptionId(gridId, "plan")
  const inset = anyActionIcon(ACTIONS)
  const shop = resolveColumnMeaning({ description: undefined, help: SHOP_HELP, title: "Shop", meaning: "help" })
  return (
    <div className="overflow-hidden rounded-md border">
      <table className="w-full text-[13px]">
        <thead className="bg-muted/40 text-start text-[12px] text-muted-foreground">
          <tr>
            <th className="px-3 py-2 text-start font-medium">
              <span className="inline-flex items-center gap-1">
                Shop
                {shop.help ? <ColumnHelpButton help={shop.help} name="About Shop" /> : null}
                <DropdownMenu>
                  <DropdownMenuTrigger aria-label="Column options for Shop" className="ms-1 grid size-4 place-items-center rounded text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                    <ChevronDown className="size-3" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="min-w-40 p-0.5">
                    <ColumnMeaningBlock description={undefined} help={SHOP_HELP} />
                  </DropdownMenuContent>
                </DropdownMenu>
              </span>
            </th>
            <th className="px-3 py-2 text-start font-medium" aria-describedby={planId}>
              <ColumnDescriptionTip description="The billing plan the shop pays for this month." descriptionId={planId} render={<span tabIndex={0} className={COLUMN_DESCRIPTION_LABEL_CLASS} />}>
                Plan
              </ColumnDescriptionTip>
            </th>
            <th className="w-10" aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.id} className="border-t">
              <td className="px-3 py-1.5">{row.name}</td>
              <td className="px-3 py-1.5">{row.plan}</td>
              <td className="px-1 py-1">
                <DropdownMenu>
                  <DataGridHint label={\`Actions for \${row.name}\`}>
                    <DropdownMenuTrigger aria-label={\`Actions for \${row.name}\`} className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>
                  </DataGridHint>
                  <DropdownMenuContent align="end">
                    {ACTIONS.map((action) => (
                      <DropdownMenuItem key={action.label} className={rowActionItemClass(hasActionDescription(action))}>
                        <RowActionContent action={action} inset={inset} description={(text, className) => <DropdownMenuItemDescription className={className}>{text}</DropdownMenuItemDescription>} />
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ColumnDescriptions items={[{ id: planId, description: "The billing plan the shop pays for this month." }]} />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>S(()=>import(`./own-parts-B5_Ny94I.js`),[]));var We=[{id:`O-101`,name:`Acme storefront restock`,note:`Deliver to the back door of the widgets warehouse; the front gate is closed on weekends and holidays`,trend:[2,6,4,9,11]},{id:`O-102`,name:`Bolt sample kit`,note:`Short note`,trend:[8,7,5,4,2]},{id:`O-103`,name:`Demo app launch boxes`,note:`Pack two boxes per pallet, label each one with the order number and the receiving dock`,trend:[3,3,6,5,8]}];function Ge(){let e=(0,M.useMemo)(()=>c({initial:We}),[]),[n,r]=(0,M.useState)(`No press yet`),[a,o]=(0,M.useState)(0),s=u()([{id:`name`,header:`Order`,cell:e=>e.name},{id:`note`,header:`Note`,size:180,cell:e=>(0,N.jsx)(t,{className:`block max-w-48`,children:e.note})},{id:`links`,header:`Links`,cell:e=>(0,N.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(`a`,{href:`#${e.id}`,className:`text-primary underline-offset-2 hover:underline`,onClick:t=>(t.preventDefault(),r(`Link of ${e.id}`)),children:`Invoice`}),(0,N.jsx)(_e,{size:`xs`,variant:`outline`,onClick:()=>r(`Shipped ${e.id}`),children:`Ship`}),(0,N.jsx)(`svg`,{"data-press-own":``,role:`img`,"aria-label":`Weekly units of ${e.id}`,viewBox:`0 0 40 12`,className:`h-3 w-10 text-primary`,children:(0,N.jsx)(`polyline`,{points:e.trend.map((e,t)=>`${t*10},${12-e}`).join(` `),fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]})}]);return(0,N.jsxs)(`div`,{className:`space-y-2`,children:[(0,N.jsx)(ge,{truncatedText:{reveal:`popover`},children:(0,N.jsx)(i,{children:(0,N.jsx)(g,{adapter:e,children:(0,N.jsx)(T,{columns:s,selectable:!1,rightMenuActions:e=>[{label:`Archive`,onAction:()=>r(`Archived ${e.id}`)}],onRowClick:e=>(o(e=>e+1),r(`Opened ${e.id}`))})})})}),(0,N.jsxs)(`p`,{className:`text-xs text-muted-foreground`,"data-testid":`row-press-log`,"data-opened":a,children:[n,`. Rows opened: `,a]})]})}var $=`import { useMemo, useState } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns, type ActionItem } from "@kitora/datagrid"
import { Button } from "@kitora/ui/button"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { TruncatedText } from "@kitora/ui/truncate"

interface Order {
  id: string
  name: string
  note: string
  trend: number[]
}

const orders: Order[] = [
  { id: "O-101", name: "Acme storefront restock", note: "Deliver to the back door of the widgets warehouse; the front gate is closed on weekends and holidays", trend: [2, 6, 4, 9, 11] },
  { id: "O-102", name: "Bolt sample kit", note: "Short note", trend: [8, 7, 5, 4, 2] },
  { id: "O-103", name: "Demo app launch boxes", note: "Pack two boxes per pallet, label each one with the order number and the receiving dock", trend: [3, 3, 6, 5, 8] },
]

/**
 * A grid whose rows open on press (\`onRowClick\`), with a narrow column of long notes under \`reveal: "popover"\`, a link,
 * a button, a small chart the app drew itself (\`data-press-own\`) and the row menu. Pressing any of those, or inside the
 * "show all" bubble, is that child's press and leaves the row closed; so does selecting text. A press anywhere else
 * opens the row.
 */
export function RowPressTable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: orders }), [])
  const [log, setLog] = useState("No press yet")
  const [opened, setOpened] = useState(0)
  const columns = defineColumns<Order>()([
    { id: "name", header: "Order", cell: (r) => r.name },
    { id: "note", header: "Note", size: 180, cell: (r) => <TruncatedText className="block max-w-48">{r.note}</TruncatedText> },
    {
      id: "links",
      header: "Links",
      cell: (r) => (
        <span className="flex items-center gap-2">
          <a href={\`#\${r.id}\`} className="text-primary underline-offset-2 hover:underline" onClick={(e) => (e.preventDefault(), setLog(\`Link of \${r.id}\`))}>
            Invoice
          </a>
          <Button size="xs" variant="outline" onClick={() => setLog(\`Shipped \${r.id}\`)}>
            Ship
          </Button>
          {/* A chart the app draws itself: no control, but a press on it should not open the row. */}
          <svg data-press-own="" role="img" aria-label={\`Weekly units of \${r.id}\`} viewBox="0 0 40 12" className="h-3 w-10 text-primary">
            <polyline points={r.trend.map((v, i) => \`\${i * 10},\${12 - v}\`).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      ),
    },
  ])
  const actions = (row: Order): ActionItem[] => [{ label: "Archive", onAction: () => setLog(\`Archived \${row.id}\`) }]
  return (
    <div className="space-y-2">
      <UIDefaultsProvider truncatedText={{ reveal: "popover" }}>
        <DataGridUIProvider>
          <DataGridProvider adapter={adapter}>
            <DataGrid columns={columns} selectable={false} rightMenuActions={actions} onRowClick={(row) => (setOpened((n) => n + 1), setLog(\`Opened \${row.id}\`))} />
          </DataGridProvider>
        </DataGridUIProvider>
      </UIDefaultsProvider>
      <p className="text-xs text-muted-foreground" data-testid="row-press-log" data-opened={opened}>
        {log}. Rows opened: {opened}
      </p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>S(()=>import(`./row-press-Uhajj2tB.js`),[]));function Ke(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(le,{title:`Basics: rows and columns`,children:`Pagination, row selection and the column menu, each a component that reads the same providers.`}),(0,N.jsx)(A,{n:1,title:`Pagination`,blurb:`DataGridPagination pages through the adapter's cursors; defaultPageSize sets the page size.`,code:I,children:(0,N.jsx)(ye,{})}),(0,N.jsx)(A,{n:2,title:`Row selection`,blurb:`selectable adds the checkbox column; useDataGridUI().selectedIds reads the selection anywhere.`,code:L,children:(0,N.jsx)(Ce,{})}),(0,N.jsx)(A,{n:3,title:`Show and hide columns`,blurb:`DataGridColumnVisibility lists every hideable column; defaultHiddenColumns starts some hidden.`,code:z,children:(0,N.jsx)(Te,{})}),(0,N.jsx)(A,{n:4,title:`Drag handles you place`,blurb:`cardsLayout with dragHandle none; a DataGridRowDragHandle in each card footer is the only place a drag starts.`,code:V,children:(0,N.jsx)(Oe,{})}),(0,N.jsx)(A,{n:5,title:`Row actions`,blurb:`One ActionItem list drives RowActionButtons and RowActionsMenu; a confirm item and a standalone ConfirmDialog ask first.`,code:H,children:(0,N.jsx)(ke,{})}),(0,N.jsx)(A,{n:6,title:`Header groups`,blurb:`columnGroups adds a header row per nesting level; each group spans its visible, contiguous columns. Hide a column and its group narrows; a column can be dragged only within its group. Leaf ids are typed by defineColumnGroups<typeof columns>().`,code:W,children:(0,N.jsx)(Me,{})}),(0,N.jsx)(A,{n:7,title:`Long labels in the row menu`,blurb:`A label stays on one line; the menu grows to the longest one within the screen, and a longer one is cut with its whole text in a tooltip on hover and on the keyboard highlight. Items without an icon line up with those that have one; a disabled item says why in its description. Right-click a row for the same items.`,code:G,children:(0,N.jsx)(Fe,{})}),(0,N.jsx)(A,{n:8,title:`What a column means`,blurb:`meta.description shows in a tooltip on hover and on keyboard focus of the header's label (the sort button, or the label of a column that does not sort), is read with the header, and shows at the top of the column menu (the touch path) and under the name in Columns. A header group's description works the same way.`,code:q,children:(0,N.jsx)(Re,{})}),(0,N.jsx)(A,{n:9,title:`A column's help`,blurb:`meta.help (title, body, sections, links, the same data a form field's help takes) puts a ? beside the header's label: its own tab stop after the sort button, Enter or Space opens it, Escape closes it. columnMeaning (per column, per grid or on DataGridUIProvider) turns a description into the help's body under the header as its title, with no tooltip, or shows both. The column menu and Columns show the same.`,code:Y,children:(0,N.jsx)(Ve,{})}),(0,N.jsx)(A,{n:10,title:`The same parts in a table of your own`,blurb:`ColumnDescriptionTip and ColumnDescriptions give your own header the grid's described label; ColumnHelpButton (with resolveColumnMeaning) its ? help and ColumnMeaningBlock the same text in its menu; DataGridHint names an icon button with the grid's tooltip; RowActionContent lays out a menu item like the grid's row menu.`,code:Q,children:(0,N.jsx)(Ue,{})}),(0,N.jsx)(A,{n:11,title:`Presses inside a row`,blurb:`A row opens on press (onRowClick), but a press on a child is the child's: the cut note's show-all button and its bubble, a link, a button, the row menu, and a chart the app drew itself, marked data-press-own. Selecting text does not open the row either; Enter or Space on a child acts on the child only.`,code:$,children:(0,N.jsx)(Ge,{})})]})}export{Ke as component};