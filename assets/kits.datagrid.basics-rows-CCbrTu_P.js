import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{t}from"./archive-BDMDG3Hl.js";import{t as n}from"./arrow-right-DvLnDhou.js";import{C as r,G as i,K as a,S as o,Y as s,_ as ee,b as c,ct as l,d as u,f as d,lt as f,m as p,ot as m,p as te,v as h,w as g,x as ne,y as re}from"./data-grid-highlight-CZAwReIM.js";import{t as ie}from"./ellipsis-BQpH7Hlw.js";import{s as ae}from"./kit-docs-DAOjTKRV.js";import{t as oe}from"./grip-vertical-CLr71Oqw.js";import{t as _}from"./pencil-CgUYwUGi.js";import{t as se}from"./trash-2-D0dGtaAo.js";import{Gn as ce,Hn as le,Kc as ue,Nc as v,Vi as y,Xc as b,Xn as x,Zn as S,sr as C}from"./index-CHmuHawV.js";import{i as w}from"./open-key-B_vY0P8-.js";import{n as T}from"./data-grid-Cv13cZCp.js";import{t as E}from"./data-grid-view--C6eHsvB.js";import{t as D}from"./cards-layout-B9PNcXGa.js";import{t as O}from"./data-grid-pagination-DCGnDCe2.js";import{t as k}from"./data-grid-column-visibility-Czn99Wdu.js";import"./kit-gallery-N-kgJ_AE.js";import{t as A}from"./example-11SmEooN.js";var j=y(`flask-conical`,[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`,key:`18mbvz`}],[`path`,{d:`M6.453 15h11.094`,key:`3shlmq`}],[`path`,{d:`M8.5 2h7`,key:`csnxdl`}]]),M=e(b(),1),N=ue(),P=Array.from({length:23},(e,t)=>({id:String(t+1),name:`Item ${t+1}`})),F=a()([{id:`id`,header:`#`,cell:e=>e.id,size:60},{id:`name`,header:`Name`,cell:e=>e.name}]);function I(){return(0,N.jsx)(l,{defaultPageSize:5,children:(0,N.jsxs)(m,{adapter:(0,M.useMemo)(()=>s({initial:P}),[]),children:[(0,N.jsx)(T,{columns:F,selectable:!1}),(0,N.jsx)(O,{pageSizeOptions:[5,10,20]})]})})}var L=`import { useMemo } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(L,()=>v(()=>import(`./pagination-DqFEcYtp.js`),[]));var R=[{id:`1`,name:`Grace Bennett`},{id:`2`,name:`Linus Whitfield`},{id:`3`,name:`Maya Chamberlain`}],z=a()([{id:`name`,header:`Name`,cell:e=>e.name}]);function B(){let{selectedIds:e}=f();return(0,N.jsxs)(`p`,{className:`mt-2 text-xs text-muted-foreground`,children:[`Selected: `,e.length?e.join(`, `):`none`]})}function V(){return(0,N.jsx)(l,{children:(0,N.jsxs)(m,{adapter:(0,M.useMemo)(()=>s({initial:R}),[]),children:[(0,N.jsx)(T,{columns:z,selectable:!0}),(0,N.jsx)(B,{})]})})}var H=`import { useMemo } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(H,()=>v(()=>import(`./selection-Dl0_sQMV.js`),[]));var de=[{id:`1`,name:`Grace Bennett`,email:`grace@example.com`,team:`Platform`},{id:`2`,name:`Linus Whitfield`,email:`linus@example.com`,team:`Design`}],U=a()([{id:`name`,header:`Name`,cell:e=>e.name,meta:{hideable:!1}},{id:`email`,header:`Email`,cell:e=>e.email},{id:`team`,header:`Team`,cell:e=>e.team}]);function fe(){return(0,N.jsx)(l,{defaultHiddenColumns:[`email`],children:(0,N.jsxs)(m,{adapter:(0,M.useMemo)(()=>s({initial:de}),[]),children:[(0,N.jsx)(k,{columns:U}),(0,N.jsx)(T,{columns:U,selectable:!1,className:`mt-2`})]})})}var W=`import { useMemo } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(W,()=>v(()=>import(`./columns-DC1hoFZd.js`),[]));var pe=[{id:`1`,title:`Write the release notes`},{id:`2`,title:`Review the pricing page`},{id:`3`,title:`Book the team offsite`}],me=a()([{id:`title`,header:`Task`,cell:e=>e.title}]),he=[D({enableRowReorder:!0,dragHandle:`none`,minCardWidth:`10rem`,footer:e=>(0,N.jsxs)(w,{rowId:e.id,className:`inline-flex items-center gap-1 text-xs text-muted-foreground`,children:[(0,N.jsx)(oe,{className:`size-3.5`}),` Move`]})})];function ge(){return(0,N.jsx)(l,{defaultLayoutId:`cards`,children:(0,N.jsx)(m,{adapter:(0,M.useMemo)(()=>s({initial:pe}),[]),children:(0,N.jsx)(E,{columns:me,layouts:he})})})}var G=`import { useMemo } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(G,()=>v(()=>import(`./drag-handle-DlXhOTSd.js`),[]));function _e(){let[e,n]=(0,M.useState)(`No action yet`),[r,i]=(0,M.useState)(!1),a=[{label:`Edit`,icon:_,tooltip:`Edit invoice`,onAction:()=>n(`Edit INV-1042`)},{label:`Archive`,icon:t,tooltip:`Archive invoice`,description:`Hidden from the list; nothing is deleted.`,onAction:()=>n(`Archived INV-1042`)},{label:`Delete`,icon:se,destructive:!0,description:`Gone for good once you confirm.`,confirm:{title:`Delete INV-1042?`,message:`This cannot be undone.`,confirmLabel:`Delete`,destructive:!0,onConfirm:()=>n(`Deleted INV-1042`)}}];return(0,N.jsxs)(`div`,{className:`space-y-2 text-sm`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between rounded border border-border px-2 py-1`,children:[(0,N.jsx)(`span`,{children:`INV-1042 · Acme Corp`}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,N.jsx)(o,{actions:a}),(0,N.jsx)(ee,{actions:a,ariaLabel:`More actions for INV-1042`})]})]}),(0,N.jsx)(`button`,{type:`button`,className:`h-7 rounded border border-border px-2 text-xs`,onClick:()=>i(!0),children:`Void all drafts…`}),(0,N.jsx)(g,{open:r,onOpenChange:i,title:`Void all drafts?`,message:`Every draft invoice is voided.`,confirmLabel:`Void`,destructive:!0,onConfirm:()=>n(`Voided all drafts`)}),(0,N.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:e})]})}var K=`import { useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(K,()=>v(()=>import(`./row-actions-BaT8c5Th.js`),[]));var ve=[{id:`C-01`,first:`Grace`,last:`Bennett`,street:`1 Demo Street`,city:`Sampleton`,email:`grace@example.com`,plan:`Pro`},{id:`C-02`,first:`Linus`,last:`Whitfield`,street:`22 Example Road`,city:`Placeville`,email:`linus@example.com`,plan:`Free`},{id:`C-03`,first:`Maya`,last:`Chamberlain`,street:`3 Test Lane`,city:`Mockford`,email:`maya@example.com`,plan:`Team`}],q=a()([{id:`id`,header:`ID`,cell:e=>(0,N.jsx)(`span`,{className:`font-mono text-xs`,children:e.id}),meta:{hideable:!1}},{id:`first`,header:`First`,cell:e=>e.first},{id:`last`,header:`Last`,cell:e=>e.last},{id:`street`,header:`Street`,cell:e=>e.street},{id:`city`,header:`City`,cell:e=>e.city},{id:`email`,header:`Email`,cell:e=>e.email},{id:`plan`,header:`Plan`,cell:e=>e.plan}]),ye=i()([{id:`name`,header:`Name`,children:[`first`,`last`]},{id:`contact`,header:`Contact`,description:`Where to reach the person`,children:[{id:`address`,header:`Address`,children:[`street`,`city`]},`email`]}]);function be(){return(0,N.jsx)(l,{children:(0,N.jsxs)(m,{adapter:(0,M.useMemo)(()=>s({initial:ve}),[]),children:[(0,N.jsx)(k,{columns:q}),(0,N.jsx)(T,{columns:q,columnGroups:ye,selectable:!1,className:`mt-2`})]})})}var J=`import { useMemo } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(J,()=>v(()=>import(`./header-groups-D5vmibgQ.js`),[]));var xe=[{id:`S-01`,name:`Acme storefront`,kind:`Shop`},{id:`S-02`,name:`Acme ads account`,kind:`Ads`},{id:`S-03`,name:`Widgets warehouse`,kind:`Warehouse`}],Se=a()([{id:`name`,header:`Source`,cell:e=>e.name},{id:`kind`,header:`Kind`,cell:e=>e.kind}]);function Ce(){let e=(0,M.useMemo)(()=>s({initial:xe}),[]),[r,i]=(0,M.useState)(`No action yet`),a=e=>[{label:`Open`,icon:n,onAction:()=>i(`Open ${e.name}`)},{label:`Open system users (${e.name} business settings, shared with every workspace)`,icon:j,onAction:()=>i(`Open system users of ${e.name}`)},{label:`Test the connection`,onAction:()=>i(`Test ${e.name}`)},{label:`Edit`,icon:_,onAction:()=>i(`Edit ${e.name}`)},{label:`Archive`,icon:t,destructive:!0,disabled:!0,description:`Used by 1 job; remove it from the job first.`,onAction:()=>{}}];return(0,N.jsxs)(`div`,{className:`space-y-2`,children:[(0,N.jsx)(l,{children:(0,N.jsx)(m,{adapter:e,children:(0,N.jsx)(T,{columns:Se,selectable:!1,rightMenuActions:a,contextMenuActions:a})})}),(0,N.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:r})]})}var Y=`import { useMemo, useState } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>v(()=>import(`./row-menu-labels-BQxqCZRQ.js`),[]));var we=[{id:`J-01`,name:`Acme orders`,keptIn:`acme-files`,loadedInto:`Warehouse`,holds:12},{id:`J-02`,name:`Widgets stock`,keptIn:`widgets-files`,loadedInto:`Warehouse`,holds:4},{id:`J-03`,name:`Demo ads`,keptIn:`demo-files`,loadedInto:`Reports`,holds:31}],X=a()([{id:`name`,header:`Job`,cell:e=>e.name,meta:{sortFieldId:`name`,hideable:!1}},{id:`keptIn`,header:`Files kept in`,cell:e=>(0,N.jsx)(`span`,{className:`font-mono text-xs`,children:e.keptIn}),meta:{sortFieldId:`keptIn`,description:`The storage folder where the job keeps the files it copies.`}},{id:`loadedInto`,header:`Loaded into`,cell:e=>e.loadedInto,meta:{description:`Where the job loads each file once it is copied. This column does not sort, so its label takes the keyboard focus.`}},{id:`holds`,header:`Holds`,cell:e=>e.holds,meta:{sortFieldId:`holds`,align:`end`,description:(0,N.jsxs)(N.Fragment,{children:[`How many files wait to be loaded. `,(0,N.jsx)(`strong`,{children:`0`}),` means the job is up to date.`]})}}]),Te=i()([{id:`where`,header:`Where`,description:`Where the files are kept and where they go.`,children:[`keptIn`,`loadedInto`]}]);function Ee(){return(0,N.jsx)(l,{children:(0,N.jsxs)(m,{adapter:(0,M.useMemo)(()=>s({initial:we}),[]),children:[(0,N.jsx)(k,{columns:X}),(0,N.jsx)(T,{columns:X,columnGroups:Te,selectable:!1,className:`mt-2`})]})})}var Z=`import { useMemo } from "react"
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>v(()=>import(`./column-descriptions-PpE7wYY_.js`),[]));var De=[{id:`acme`,name:`Acme storefront`,plan:`Growth`},{id:`widgets`,name:`Widgets Inc`,plan:`Starter`}],Q=[{label:`Rename`,icon:_,onAction:()=>{}},{label:`Archive`,icon:t,onAction:()=>{},description:`Hidden from every list; nothing is deleted`}];function Oe(){let e=p((0,M.useId)(),`plan`),t=re(Q);return(0,N.jsxs)(`div`,{className:`overflow-hidden rounded-md border`,children:[(0,N.jsxs)(`table`,{className:`w-full text-[13px]`,children:[(0,N.jsx)(`thead`,{className:`bg-muted/40 text-start text-[12px] text-muted-foreground`,children:(0,N.jsxs)(`tr`,{children:[(0,N.jsx)(`th`,{className:`px-3 py-2 text-start font-medium`,children:`Shop`}),(0,N.jsx)(`th`,{className:`px-3 py-2 text-start font-medium`,"aria-describedby":e,children:(0,N.jsx)(d,{description:`The billing plan the shop pays for this month.`,descriptionId:e,render:(0,N.jsx)(`span`,{tabIndex:0,className:u}),children:`Plan`})}),(0,N.jsx)(`th`,{className:`w-10`,"aria-label":`Actions`})]})}),(0,N.jsx)(`tbody`,{children:De.map(e=>(0,N.jsxs)(`tr`,{className:`border-t`,children:[(0,N.jsx)(`td`,{className:`px-3 py-1.5`,children:e.name}),(0,N.jsx)(`td`,{className:`px-3 py-1.5`,children:e.plan}),(0,N.jsx)(`td`,{className:`px-1 py-1`,children:(0,N.jsxs)(le,{children:[(0,N.jsx)(r,{label:`Actions for ${e.name}`,children:(0,N.jsx)(C,{"aria-label":`Actions for ${e.name}`,className:`grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,children:(0,N.jsx)(ie,{className:`size-4`})})}),(0,N.jsx)(ce,{align:`end`,children:Q.map(e=>(0,N.jsx)(x,{className:ne(c(e)),children:(0,N.jsx)(h,{action:e,inset:t,description:(e,t)=>(0,N.jsx)(S,{className:t,children:e})})},e.label))})]})})]},e.id))})]}),(0,N.jsx)(te,{items:[{id:e,description:`The billing plan the shop pays for this month.`}]})]})}var $=`import { Archive, MoreHorizontal, Pencil } from "lucide-react"
import { useId } from "react"
import { anyActionIcon, COLUMN_DESCRIPTION_LABEL_CLASS, ColumnDescriptions, ColumnDescriptionTip, columnDescriptionId, DataGridHint, hasActionDescription, RowActionContent, rowActionItemClass, type ActionItem } from "@kitora/datagrid"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuItemDescription, DropdownMenuTrigger } from "@kitora/ui/dropdown-menu"

const ROWS = [
  { id: "acme", name: "Acme storefront", plan: "Growth" },
  { id: "widgets", name: "Widgets Inc", plan: "Starter" },
]

const ACTIONS: ActionItem[] = [
  { label: "Rename", icon: Pencil, onAction: () => {} },
  { label: "Archive", icon: Archive, onAction: () => {}, description: "Hidden from every list; nothing is deleted" },
]

/**
 * The parts the grid draws its headers and row menus with, in a table of your own: a header label whose description
 * shows in a tooltip on hover and keyboard focus (ColumnDescriptionTip, with the hidden texts in ColumnDescriptions), an
 * icon button named by the grid's tooltip (DataGridHint) and a row menu item laid out like the grid's (RowActionContent).
 */
export function OwnPartsTable() {
  const gridId = useId()
  const planId = columnDescriptionId(gridId, "plan")
  const inset = anyActionIcon(ACTIONS)
  return (
    <div className="overflow-hidden rounded-md border">
      <table className="w-full text-[13px]">
        <thead className="bg-muted/40 text-start text-[12px] text-muted-foreground">
          <tr>
            <th className="px-3 py-2 text-start font-medium">Shop</th>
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
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>v(()=>import(`./own-parts-ClZx8pql.js`),[]));function ke(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(ae,{title:`Basics: rows and columns`,children:`Pagination, row selection and the column menu, each a component that reads the same providers.`}),(0,N.jsx)(A,{n:1,title:`Pagination`,blurb:`DataGridPagination pages through the adapter's cursors; defaultPageSize sets the page size.`,code:L,children:(0,N.jsx)(I,{})}),(0,N.jsx)(A,{n:2,title:`Row selection`,blurb:`selectable adds the checkbox column; useDataGridUI().selectedIds reads the selection anywhere.`,code:H,children:(0,N.jsx)(V,{})}),(0,N.jsx)(A,{n:3,title:`Show and hide columns`,blurb:`DataGridColumnVisibility lists every hideable column; defaultHiddenColumns starts some hidden.`,code:W,children:(0,N.jsx)(fe,{})}),(0,N.jsx)(A,{n:4,title:`Drag handles you place`,blurb:`cardsLayout with dragHandle none; a DataGridRowDragHandle in each card footer is the only place a drag starts.`,code:G,children:(0,N.jsx)(ge,{})}),(0,N.jsx)(A,{n:5,title:`Row actions`,blurb:`One ActionItem list drives RowActionButtons and RowActionsMenu; a confirm item and a standalone ConfirmDialog ask first.`,code:K,children:(0,N.jsx)(_e,{})}),(0,N.jsx)(A,{n:6,title:`Header groups`,blurb:`columnGroups adds a header row per nesting level; each group spans its visible, contiguous columns. Hide a column and its group narrows; a column can be dragged only within its group. Leaf ids are typed by defineColumnGroups<typeof columns>().`,code:J,children:(0,N.jsx)(be,{})}),(0,N.jsx)(A,{n:7,title:`Long labels in the row menu`,blurb:`A label stays on one line; the menu grows to the longest one within the screen, and a longer one is cut with its whole text in a tooltip on hover and on the keyboard highlight. Items without an icon line up with those that have one; a disabled item says why in its description. Right-click a row for the same items.`,code:Y,children:(0,N.jsx)(Ce,{})}),(0,N.jsx)(A,{n:8,title:`What a column means`,blurb:`meta.description shows in a tooltip on hover and on keyboard focus of the header's label (the sort button, or the label of a column that does not sort), is read with the header, and shows at the top of the column menu (the touch path) and under the name in Columns. A header group's description works the same way.`,code:Z,children:(0,N.jsx)(Ee,{})}),(0,N.jsx)(A,{n:9,title:`The same parts in a table of your own`,blurb:`ColumnDescriptionTip and ColumnDescriptions give your own header the grid's described label; DataGridHint names an icon button with the grid's tooltip; RowActionContent lays out a menu item like the grid's row menu.`,code:$,children:(0,N.jsx)(Oe,{})})]})}export{ke as component};