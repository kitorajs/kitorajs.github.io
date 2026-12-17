import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{Ct as n,J as r,Q as i,St as a,Y as o,_ as ee,ct as s,d as te,dt as ne,ft as c,mt as l,p as u,pt as d,r as re,v as ie,wt as f,xt as p}from"./data-grid-highlight-CrXDEzdC.js";import{t as m}from"./pencil-C0DaYoA7.js";import{t as h}from"./trash-2-D8p9ERib.js";import{Qc as g,mi as _,nl as v,zc as y}from"./index-5_MGVkUx.js";import{t as b}from"./badge-DcjcUR3X.js";import{a as x}from"./people-BRrfOM6b.js";import{t as S}from"./checkbox-BWhp-xfs.js";import{a as ae,i as oe,n as C,o as w,r as T,t as E}from"./data-grid-BJetRcjc.js";var D=e({DataTableBuildYourOwn:()=>N}),O=t(v(),1),k=g(),A=[{id:`1`,name:`Alex Kim`,role:`Owner`},{id:`2`,name:`Grace Hopper`,role:`Maintainer`},{id:`3`,name:`Linus Torvalds`,role:`Member`}],j=o()([{id:`name`,header:`Name`,cell:e=>e.name,meta:{sortFieldId:`name`}},{id:`role`,header:`Role`,cell:e=>e.role,meta:{sortFieldId:`role`,help:{body:`What the member may do in the workspace.`},edit:{type:`text`,patch:e=>({role:String(e)})}}}]);function M(){let{rows:e,getRowId:t}=a(),{sort:n,setSort:r,isSelected:i,toggleColumn:o,hiddenColumns:p,openFilterFor:m,messages:h}=f(),g=ie(),_=l(),v=j.filter(e=>!p.includes(e.id)),y=w(e.map(e=>t(e))),[b,x]=(0,O.useState)(null);re({host:b});let C=d({root:b,..._,text:h.editHint});return(0,k.jsx)(ne,{value:C.id,children:(0,k.jsxs)(c,{value:C.tip,children:[(0,k.jsxs)(`table`,{ref:x,className:`w-full text-sm`,children:[(0,k.jsx)(`thead`,{children:(0,k.jsxs)(`tr`,{className:`border-b border-border text-start`,children:[(0,k.jsx)(`th`,{className:`w-9 px-3 py-2`,children:(0,k.jsx)(S,{checked:y.allSelected,indeterminate:y.someSelected,onCheckedChange:e=>y.toggleAll(e),"aria-label":`Select all rows on this page`})}),v.map(e=>{let t=e.meta?.sortFieldId,i=n.find(e=>e.fieldId===t)?.direction,a=e.meta?.label??(typeof e.header==`string`?e.header:e.id),s=ee({description:e.meta?.description,help:e.meta?.help,title:a,meaning:g(e.meta?.meaning)});return(0,k.jsx)(`th`,{"aria-sort":t?oe(i):void 0,className:`px-3 py-2 text-start text-xs font-medium text-muted-foreground`,children:(0,k.jsxs)(`span`,{className:`inline-flex items-center gap-1`,children:[t?(0,k.jsxs)(`button`,{type:`button`,onClick:()=>r(e=>ae(e,t)),className:`inline-flex items-center gap-1.5 hover:text-foreground`,children:[typeof e.header==`function`?e.header():e.header,(0,k.jsx)(T,{dir:i})]}):typeof e.header==`function`?e.header():e.header,s.help?(0,k.jsx)(te,{help:s.help,name:u(h.columnHelp,a)}):null,(0,k.jsx)(E,{col:e,currentDir:i,onSortAsc:()=>t&&r([{fieldId:t,direction:`asc`}]),onSortDesc:()=>t&&r([{fieldId:t,direction:`desc`}]),onClearSort:()=>t&&r(e=>e.filter(e=>e.fieldId!==t)),onFilter:()=>e.meta?.filterFieldId&&m(e.meta.filterFieldId),onHide:()=>o(e.id)})]})},e.id)})]})}),(0,k.jsx)(`tbody`,{children:e.map((e,n)=>{let r=t(e);return(0,k.jsxs)(`tr`,{className:i(r)?`border-b border-border/60 bg-primary/8`:`border-b border-border/60`,onClick:e=>y.onRowSelectClick(r,n,e),children:[(0,k.jsx)(`td`,{className:`px-3 py-2`,onClick:e=>e.stopPropagation(),children:(0,k.jsx)(S,{checked:i(r),onCheckedChange:e=>y.toggleRow(r,e,n),"aria-label":`Select row`})}),v.map(t=>(0,k.jsx)(`td`,{className:`px-3 py-2`,children:t.meta?.edit?(0,k.jsx)(s,{row:e,rowIndex:n,rowId:r,col:t}):t.cell(e,n)},t.id))]},r)})})]}),C.node]})})}function N(){return(0,k.jsx)(`div`,{className:`w-full overflow-x-auto rounded-lg border border-border bg-card`,children:(0,k.jsx)(n,{children:(0,k.jsx)(p,{adapter:(0,O.useMemo)(()=>i({initial:A}),[]),children:(0,k.jsx)(M,{})})})})}var P=e({DataTableCellRange:()=>R}),F=[{id:`1`,person:`Alex Kim`,mon:`Early`,tue:`Early`,wed:`Off`,thu:`Late`,fri:`Late`},{id:`2`,person:`Grace Bennett`,mon:`Late`,tue:`Off`,wed:`Early`,thu:`Early`,fri:`Off`},{id:`3`,person:`Mira Otieno`,mon:`Off`,tue:`Late`,wed:`Late`,thu:`Off`,fri:`Early`},{id:`4`,person:`Linus Whitfield`,mon:`Early`,tue:`Early`,wed:`Early`,thu:`Late`,fri:`Off`}],I=(e,t)=>({id:e,header:t,cell:t=>t[e]}),L=o()([{id:`person`,header:`Person`,cell:e=>(0,k.jsx)(`span`,{className:`font-medium`,children:e.person}),meta:{pin:`start`}},I(`mon`,`Mon`),I(`tue`,`Tue`),I(`wed`,`Wed`),I(`thu`,`Thu`),I(`fri`,`Fri`)]);function R(){return(0,k.jsx)(`div`,{className:`w-full`,children:(0,k.jsx)(n,{children:(0,k.jsx)(p,{adapter:(0,O.useMemo)(()=>i({initial:F}),[]),children:(0,k.jsx)(C,{columns:L,cellSelection:!0,selectable:!1})})})})}var z=e({DataTableComposeInvoicesWithBulkAction:()=>H}),se=[{id:`inv-1`,customer:`Acme`,status:`paid`,amount:1200},{id:`inv-2`,customer:`Globex`,status:`due`,amount:480},{id:`inv-3`,customer:`Initech`,status:`paid`,amount:2950}],B=o()([{id:`customer`,header:`Customer`,cell:e=>e.customer,meta:{sortFieldId:`customer`}},{id:`status`,header:`Status`,cell:e=>(0,k.jsx)(b,{variant:e.status===`paid`?`secondary`:`destructive`,children:e.status===`paid`?`Paid`:`Due`})},{id:`amount`,header:`Amount`,cell:e=>`$${e.amount.toLocaleString(`en-US`)}`,meta:{sortFieldId:`amount`,align:`end`}}]);function V(){let{selectedIds:e,setSelectedIds:t}=f();return(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-sm`,children:[(0,k.jsxs)(`span`,{className:`text-muted-foreground`,children:[e.length,` selected`]}),(0,k.jsx)(_,{size:`sm`,variant:`outline`,disabled:e.length===0,onClick:()=>t([]),children:`Send reminder`})]})}function H(){return(0,k.jsx)(`div`,{className:`w-full max-w-md space-y-2`,children:(0,k.jsx)(n,{children:(0,k.jsxs)(p,{adapter:(0,O.useMemo)(()=>i({initial:se}),[]),children:[(0,k.jsx)(V,{}),(0,k.jsx)(C,{columns:B,selectable:!0,useAdapterDefaults:!1})]})})})}var U=e({DataTableHeaderGroups:()=>le}),W=[{id:`1`,region:`North`,janRevenue:12400,janUnits:310,febRevenue:13900,febUnits:342},{id:`2`,region:`South`,janRevenue:9800,janUnits:251,febRevenue:10350,febUnits:266},{id:`3`,region:`West`,janRevenue:15100,janUnits:388,febRevenue:14700,febUnits:371}],G=e=>`$${e.toLocaleString(`en-US`)}`,K=o()([{id:`region`,header:`Region`,cell:e=>(0,k.jsx)(`span`,{className:`font-medium`,children:e.region}),meta:{pin:`start`}},{id:`janRevenue`,header:`Revenue`,cell:e=>G(e.janRevenue),meta:{align:`end`}},{id:`janUnits`,header:`Units`,cell:e=>e.janUnits,meta:{align:`end`}},{id:`febRevenue`,header:`Revenue`,cell:e=>G(e.febRevenue),meta:{align:`end`}},{id:`febUnits`,header:`Units`,cell:e=>e.febUnits,meta:{align:`end`}}]),ce=r()([{id:`jan`,header:`January`,children:[`janRevenue`,`janUnits`]},{id:`feb`,header:`February`,children:[`febRevenue`,`febUnits`]}]);function le(){return(0,k.jsx)(`div`,{className:`w-full`,children:(0,k.jsx)(n,{children:(0,k.jsx)(p,{adapter:(0,O.useMemo)(()=>i({initial:W}),[]),children:(0,k.jsx)(C,{columns:K,columnGroups:ce,selectable:!1})})})})}var ue=e({DataTableSortableSelectable:()=>pe}),de=[{id:`1`,name:`Alex Kim`,email:`alex@example.com`,role:`Owner`,status:`active`,joined:`2023-08-12`},{id:`2`,name:`Grace Hopper`,email:`grace@example.com`,role:`Maintainer`,status:`active`,joined:`2024-01-04`},{id:`3`,name:`Linus Torvalds`,email:`linus@example.com`,role:`Member`,status:`active`,joined:`2024-03-22`},{id:`4`,name:`Mira Otieno`,email:`mira@example.com`,role:`Member`,status:`invited`,joined:`2024-05-01`},{id:`5`,name:`Ada Lovelace`,email:`ada@example.com`,role:`Viewer`,status:`suspended`,joined:`2024-04-19`}],fe={active:(0,k.jsx)(b,{variant:`outline`,className:`border-emerald-500/40 text-emerald-700 dark:text-emerald-400`,children:`Active`}),invited:(0,k.jsx)(b,{variant:`outline`,className:`border-amber-500/40 text-amber-700 dark:text-amber-400`,children:`Invited`}),suspended:(0,k.jsx)(b,{variant:`outline`,className:`border-rose-500/40 text-rose-700 dark:text-rose-400`,children:`Suspended`})},q=o()([{id:`name`,header:`Name`,cell:e=>(0,k.jsx)(x,{person:{name:e.name},secondary:e.email}),meta:{sortFieldId:`name`}},{id:`role`,header:`Role`,cell:e=>(0,k.jsx)(`span`,{className:`text-muted-foreground`,children:e.role}),meta:{sortFieldId:`role`}},{id:`status`,header:`Status`,cell:e=>fe[e.status]},{id:`joined`,header:`Joined`,cell:e=>(0,k.jsx)(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e.joined}),meta:{sortFieldId:`joined`}}]),J=e=>[{label:`Edit`,icon:m,onAction:()=>void 0},{label:`Remove`,icon:h,destructive:!0,confirm:{title:`Remove ${e.name}?`,message:`They lose access to this workspace.`,confirmLabel:`Remove`,destructive:!0,onConfirm:()=>void 0}}];function pe(){return(0,k.jsx)(`div`,{className:`w-full`,children:(0,k.jsx)(n,{children:(0,k.jsx)(p,{adapter:(0,O.useMemo)(()=>i({initial:de}),[]),children:(0,k.jsx)(C,{columns:q,selectable:!0,rowLabel:e=>e.name,rightMenuActions:J,contextMenuActions:J})})})})}var Y=`import { useMemo, useState } from "react"
import { ariaSortOf, ColumnHelpButton, columnHelpLabel, createInMemoryAdapter, cycleHeaderSort, DataGridColumnHeaderMenu, DataGridProvider, DataGridSortIcon, DataGridUIProvider, defineColumns, EditableCell, EditHintIdProvider, EditHintTipProvider, resolveColumnMeaning, useDataGrid, useDataGridColumnMeaning, useDataGridEditHint, useDataGridEditHintSetting, useDataGridHistoryShortcuts, useDataGridPageSelection, useDataGridUI, type DataGridColumn } from "@kitora/datagrid"
import { Checkbox } from "@kitora/ui/checkbox"

interface Member {
  id: string
  name: string
  role: string
}

const MEMBERS: Member[] = [
  { id: "1", name: "Alex Kim", role: "Owner" },
  { id: "2", name: "Grace Hopper", role: "Maintainer" },
  { id: "3", name: "Linus Torvalds", role: "Member" },
]

// \`meta.sortFieldId\` makes a header sortable; \`meta.edit\` makes its cells editable (double-click, Enter saves, Escape cancels);
// \`meta.help\` puts a "?" beside the header that opens the column's help.
const columns: readonly DataGridColumn<Member>[] = defineColumns<Member>()([
  { id: "name", header: "Name", cell: (r) => r.name, meta: { sortFieldId: "name" } },
  { id: "role", header: "Role", cell: (r) => r.role, meta: { sortFieldId: "role", help: { body: "What the member may do in the workspace." }, edit: { type: "text", patch: (v) => ({ role: String(v) }) } } },
])

/** The table: your own markup, with the grid's state and parts (sort cycle, page selection, header menu, editable cell and its hint, undo keys). */
function MemberTable() {
  const { rows, getRowId } = useDataGrid<Member>()
  const { sort, setSort, isSelected, toggleColumn, hiddenColumns, openFilterFor, messages } = useDataGridUI()
  // The form a column's meaning takes (the column's, the grid's, the provider's), and the edit hint in effect.
  const meaningOf = useDataGridColumnMeaning()
  const editHint = useDataGridEditHintSetting()
  const visible = columns.filter((col) => !hiddenColumns.includes(col.id))
  const ids = rows.map((row) => getRowId(row))
  const selection = useDataGridPageSelection(ids)
  // Mod+Z / Mod+Shift+Z undo and redo an edit while focus is in the table.
  const [host, setHost] = useState<HTMLTableElement | null>(null)
  useDataGridHistoryShortcuts({ host })
  // "Double-click or press Enter to edit": one tooltip and one description for the table, named by every editable cell;
  // \`EditHintTipProvider\` lets a cut text in an editable cell share that one bubble (its whole text above the hint).
  const hint = useDataGridEditHint({ root: host, ...editHint, text: messages.editHint })
  return (
    <EditHintIdProvider value={hint.id}>
      <EditHintTipProvider value={hint.tip}>
      <table ref={setHost} className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-start">
            <th className="w-9 px-3 py-2">
              <Checkbox checked={selection.allSelected} indeterminate={selection.someSelected} onCheckedChange={(v) => selection.toggleAll(v)} aria-label="Select all rows on this page" />
            </th>
            {visible.map((col) => {
              const fieldId = col.meta?.sortFieldId
              const dir = sort.find((s) => s.fieldId === fieldId)?.direction
              const title = col.meta?.label ?? (typeof col.header === "string" ? col.header : col.id)
              const meaning = resolveColumnMeaning({ description: col.meta?.description, help: col.meta?.help, title, meaning: meaningOf(col.meta?.meaning) })
              return (
                <th key={col.id} aria-sort={fieldId ? ariaSortOf(dir) : undefined} className="px-3 py-2 text-start text-xs font-medium text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    {fieldId ? (
                      <button type="button" onClick={() => setSort((prev) => cycleHeaderSort(prev, fieldId))} className="inline-flex items-center gap-1.5 hover:text-foreground">
                        {typeof col.header === "function" ? col.header() : col.header}
                        <DataGridSortIcon dir={dir} />
                      </button>
                    ) : typeof col.header === "function" ? (
                      col.header()
                    ) : (
                      col.header
                    )}
                    {meaning.help ? <ColumnHelpButton help={meaning.help} name={columnHelpLabel(messages.columnHelp, title)} /> : null}
                    <DataGridColumnHeaderMenu
                      col={col}
                      currentDir={dir}
                      onSortAsc={() => fieldId && setSort([{ fieldId, direction: "asc" }])}
                      onSortDesc={() => fieldId && setSort([{ fieldId, direction: "desc" }])}
                      onClearSort={() => fieldId && setSort((prev) => prev.filter((s) => s.fieldId !== fieldId))}
                      onFilter={() => col.meta?.filterFieldId && openFilterFor(col.meta.filterFieldId)}
                      onHide={() => toggleColumn(col.id)}
                    />
                  </span>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const id = getRowId(row)
            return (
              <tr key={id} className={isSelected(id) ? "border-b border-border/60 bg-primary/8" : "border-b border-border/60"} onClick={(e) => selection.onRowSelectClick(id, rowIndex, e)}>
                <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                  <Checkbox checked={isSelected(id)} onCheckedChange={(v) => selection.toggleRow(id, v, rowIndex)} aria-label="Select row" />
                </td>
                {visible.map((col) => (
                  <td key={col.id} className="px-3 py-2">
                    {col.meta?.edit ? <EditableCell row={row} rowIndex={rowIndex} rowId={id} col={col} /> : col.cell(row, rowIndex)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
      {hint.node}
      </EditHintTipProvider>
    </EditHintIdProvider>
  )
}

/** A sortable, selectable table with an editable column, built from the datagrid's public state and parts instead of \`<DataGrid>\`. */
export function DataTableBuildYourOwn() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: MEMBERS }), [])
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-card">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <MemberTable />
        </DataGridProvider>
      </DataGridUIProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Y,()=>y(()=>import(`./build-your-own-CJbwhpNS.js`),[]));var X=`import { useMemo } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"

interface Shift {
  id: string
  person: string
  mon: string
  tue: string
  wed: string
  thu: string
  fri: string
}

const shifts: Shift[] = [
  { id: "1", person: "Alex Kim", mon: "Early", tue: "Early", wed: "Off", thu: "Late", fri: "Late" },
  { id: "2", person: "Grace Bennett", mon: "Late", tue: "Off", wed: "Early", thu: "Early", fri: "Off" },
  { id: "3", person: "Mira Otieno", mon: "Off", tue: "Late", wed: "Late", thu: "Off", fri: "Early" },
  { id: "4", person: "Linus Whitfield", mon: "Early", tue: "Early", wed: "Early", thu: "Late", fri: "Off" },
]

const day = (id: "mon" | "tue" | "wed" | "thu" | "fri", header: string) => ({ id, header, cell: (r: Shift) => r[id] })

// \`cellSelection\`: drag across cells, Shift-click, or Shift + arrows to select a rectangle; Escape clears it.
const columns = defineColumns<Shift>()([
  { id: "person", header: "Person", cell: (r) => <span className="font-medium">{r.person}</span>, meta: { pin: "start" } },
  day("mon", "Mon"),
  day("tue", "Tue"),
  day("wed", "Wed"),
  day("thu", "Thu"),
  day("fri", "Fri"),
])

export function DataTableCellRange() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: shifts }), [])
  return (
    <div className="w-full">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <DataGrid columns={columns} cellSelection selectable={false} />
        </DataGridProvider>
      </DataGridUIProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(X,()=>y(()=>import(`./cell-range-DiEsicwg.js`),[]));var Z=`import { useMemo } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns, useDataGridUI } from "@kitora/datagrid"
import { Badge } from "@kitora/ui/badge"
import { Button } from "@kitora/ui/button"

interface Invoice {
  id: string
  customer: string
  status: "paid" | "due"
  amount: number
}

const invoices: Invoice[] = [
  { id: "inv-1", customer: "Acme", status: "paid", amount: 1200 },
  { id: "inv-2", customer: "Globex", status: "due", amount: 480 },
  { id: "inv-3", customer: "Initech", status: "paid", amount: 2950 },
]

const columns = defineColumns<Invoice>()([
  { id: "customer", header: "Customer", cell: (r) => r.customer, meta: { sortFieldId: "customer" } },
  {
    id: "status",
    header: "Status",
    cell: (r) => <Badge variant={r.status === "paid" ? "secondary" : "destructive"}>{r.status === "paid" ? "Paid" : "Due"}</Badge>,
  },
  { id: "amount", header: "Amount", cell: (r) => \`$\${r.amount.toLocaleString("en-US")}\`, meta: { sortFieldId: "amount", align: "end" } },
])

/** Reads the grid's selection from the UI provider and acts on it. */
function BulkBar() {
  const { selectedIds, setSelectedIds } = useDataGridUI()
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
      <span className="text-muted-foreground">{selectedIds.length} selected</span>
      <Button size="sm" variant="outline" disabled={selectedIds.length === 0} onClick={() => setSelectedIds([])}>
        Send reminder
      </Button>
    </div>
  )
}

export function DataTableComposeInvoicesWithBulkAction() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: invoices }), [])
  return (
    <div className="w-full max-w-md space-y-2">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <BulkBar />
          <DataGrid columns={columns} selectable useAdapterDefaults={false} />
        </DataGridProvider>
      </DataGridUIProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Z,()=>y(()=>import(`./compose-B4e5zEhl.js`),[]));var Q=`import { useMemo } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumnGroups, defineColumns } from "@kitora/datagrid"

interface Quarter {
  id: string
  region: string
  janRevenue: number
  janUnits: number
  febRevenue: number
  febUnits: number
}

const quarters: Quarter[] = [
  { id: "1", region: "North", janRevenue: 12400, janUnits: 310, febRevenue: 13900, febUnits: 342 },
  { id: "2", region: "South", janRevenue: 9800, janUnits: 251, febRevenue: 10350, febUnits: 266 },
  { id: "3", region: "West", janRevenue: 15100, janUnits: 388, febRevenue: 14700, febUnits: 371 },
]

const money = (n: number) => \`$\${n.toLocaleString("en-US")}\`

const columns = defineColumns<Quarter>()([
  { id: "region", header: "Region", cell: (r) => <span className="font-medium">{r.region}</span>, meta: { pin: "start" } },
  { id: "janRevenue", header: "Revenue", cell: (r) => money(r.janRevenue), meta: { align: "end" } },
  { id: "janUnits", header: "Units", cell: (r) => r.janUnits, meta: { align: "end" } },
  { id: "febRevenue", header: "Revenue", cell: (r) => money(r.febRevenue), meta: { align: "end" } },
  { id: "febUnits", header: "Units", cell: (r) => r.febUnits, meta: { align: "end" } },
])

// \`columnGroups\` adds a header row; each group spans its visible, contiguous columns.
const groups = defineColumnGroups<typeof columns>()([
  { id: "jan", header: "January", children: ["janRevenue", "janUnits"] },
  { id: "feb", header: "February", children: ["febRevenue", "febUnits"] },
])

export function DataTableHeaderGroups() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: quarters }), [])
  return (
    <div className="w-full">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <DataGrid columns={columns} columnGroups={groups} selectable={false} />
        </DataGridProvider>
      </DataGridUIProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(Q,()=>y(()=>import(`./header-groups-BKeqJ0r0.js`),[]));var $=`import { useMemo, type ReactNode } from "react"
import { Pencil, Trash2 } from "lucide-react"
import { DataGrid, DataGridProvider, DataGridUIProvider, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"
import type { ActionItem } from "@kitora/datagrid"
import { PersonLabel } from "@kitora/display"
import { Badge } from "@kitora/ui/badge"

interface DemoUser {
  id: string
  name: string
  email: string
  role: string
  status: "active" | "invited" | "suspended"
  joined: string
}

const users: DemoUser[] = [
  { id: "1", name: "Alex Kim", email: "alex@example.com", role: "Owner", status: "active", joined: "2023-08-12" },
  { id: "2", name: "Grace Hopper", email: "grace@example.com", role: "Maintainer", status: "active", joined: "2024-01-04" },
  { id: "3", name: "Linus Torvalds", email: "linus@example.com", role: "Member", status: "active", joined: "2024-03-22" },
  { id: "4", name: "Mira Otieno", email: "mira@example.com", role: "Member", status: "invited", joined: "2024-05-01" },
  { id: "5", name: "Ada Lovelace", email: "ada@example.com", role: "Viewer", status: "suspended", joined: "2024-04-19" },
]

const statusBadge: Record<DemoUser["status"], ReactNode> = {
  active: (
    <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 dark:text-emerald-400">
      Active
    </Badge>
  ),
  invited: (
    <Badge variant="outline" className="border-amber-500/40 text-amber-700 dark:text-amber-400">
      Invited
    </Badge>
  ),
  suspended: (
    <Badge variant="outline" className="border-rose-500/40 text-rose-700 dark:text-rose-400">
      Suspended
    </Badge>
  ),
}

// \`meta.sortFieldId\` makes a header clickable: asc, desc, off.
const columns = defineColumns<DemoUser>()([
  { id: "name", header: "Name", cell: (r) => <PersonLabel person={{ name: r.name }} secondary={r.email} />, meta: { sortFieldId: "name" } },
  { id: "role", header: "Role", cell: (r) => <span className="text-muted-foreground">{r.role}</span>, meta: { sortFieldId: "role" } },
  { id: "status", header: "Status", cell: (r) => statusBadge[r.status] },
  { id: "joined", header: "Joined", cell: (r) => <span className="font-mono text-xs text-muted-foreground">{r.joined}</span>, meta: { sortFieldId: "joined" } },
])

const rowActions = (row: DemoUser): ActionItem[] => [
  { label: "Edit", icon: Pencil, onAction: () => undefined },
  { label: "Remove", icon: Trash2, destructive: true, confirm: { title: \`Remove \${row.name}?\`, message: "They lose access to this workspace.", confirmLabel: "Remove", destructive: true, onConfirm: () => undefined } },
]

export function DataTableSortableSelectable() {
  const adapter = useMemo(() => createInMemoryAdapter({ initial: users }), [])
  return (
    <div className="w-full">
      <DataGridUIProvider>
        <DataGridProvider adapter={adapter}>
          <DataGrid columns={columns} selectable rowLabel={(r) => r.name} rightMenuActions={rowActions} contextMenuActions={rowActions} />
        </DataGridProvider>
      </DataGridUIProvider>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set($,()=>y(()=>import(`./sortable-selectable-G_uABgAW.js`),[]));var me={"./demos/data-table/build-your-own.tsx":D,"./demos/data-table/cell-range.tsx":P,"./demos/data-table/compose.tsx":z,"./demos/data-table/header-groups.tsx":U,"./demos/data-table/sortable-selectable.tsx":ue},he={"./demos/data-table/build-your-own.tsx":Y,"./demos/data-table/cell-range.tsx":X,"./demos/data-table/compose.tsx":Z,"./demos/data-table/header-groups.tsx":Q,"./demos/data-table/sortable-selectable.tsx":$};export{me as modules,he as sources};