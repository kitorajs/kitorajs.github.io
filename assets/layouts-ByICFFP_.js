import{Qc as e}from"./index-Dg2kbrwn.js";import{n as t}from"./lib-Iz9D2-rB.js";var n=e(),r={title:`Layouts`,description:`Table / cards / kanban / media-grid + DataGridLayout interface for custom views.`,order:5};function i(e){let r={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h1,{children:`Layouts`}),`
`,(0,n.jsxs)(r.p,{children:[`Same data + adapter, different render. The grid ships four built-in
layouts and accepts pluggable custom ones via `,(0,n.jsx)(r.code,{children:`DataGridLayout`}),`.`]}),`
`,`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Layout id`}),(0,n.jsx)(r.th,{children:`Factory`}),(0,n.jsx)(r.th,{children:`What it draws`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`table`})}),(0,n.jsx)(r.td,{children:`(built-in)`}),(0,n.jsx)(r.td,{children:`Classic rows + columns — sort header, drag-resize, pin, inline edit, group-by sections, tree expansion`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`cards`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`cardsLayout()`})}),(0,n.jsx)(r.td,{children:`Responsive grid of cards — same data + selection + row actions`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`kanban`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`kanbanLayout()`})}),(0,n.jsx)(r.td,{children:`Group-by-column board with drag-to-column rerouting`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`media-grid`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`mediaGridLayout()`})}),(0,n.jsxs)(r.td,{children:[`Google-Photos-style gallery (see `,(0,n.jsx)(r.a,{href:`/kits/datagrid/docs/media-grid`,children:`MediaGrid`}),`)`]})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Switch by setting `,(0,n.jsx)(r.code,{children:`useDataGridUI().layoutId`}),`, or mount the built-in
toolbar control `,(0,n.jsx)(r.code,{children:`<DataGridLayoutSwitcher layouts={[...]} />`}),`.`]}),`
`,`
`,`
`,(0,n.jsxs)(r.h2,{children:[(0,n.jsx)(r.code,{children:`<DataGridView>`}),` — the renderer`]}),`
`,`
`,(0,n.jsxs)(r.p,{children:[`Use `,(0,n.jsx)(r.code,{children:`<DataGridView>`}),` (not `,(0,n.jsx)(r.code,{children:`<DataGrid>`}),` directly) to support non-table
layouts. It reads `,(0,n.jsx)(r.code,{children:`useDataGridUI().layoutId`}),` and dispatches:`]}),`
`,`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[2,"import"]," ",[11,"{"]],["  ",[12,"DataGridView"],[11,","]],["  ",[12,"cardsLayout"],[11,","]],["  ",[12,"kanbanLayout"],[11,","]],["  ",[12,"mediaGridLayout"],[11,","]],["  ",[12,"DataGridLayoutSwitcher"],[11,","]],[[11,"}"]," ",[2,"from"]," ",[3,"'@kitora/datagrid'"]],[],[[2,"const"]," ",[12,"layouts"]," ",[10,"="]," ",[11,"["]],["  ",[5,"cardsLayout"],[11,"<"],[6,"User"],[11,">({"]],["    ",[9,"headlineColumnId"],[11,":"]," ",[3,"'name'"],[11,","]],["    ",[9,"bodyColumnIds"],[11,":"]," ",[11,"["],[3,"'role'"],[11,","]," ",[3,"'status'"],[11,","]," ",[3,"'team'"],[11,"],"]],["  ",[11,"}),"]],["  ",[5,"kanbanLayout"],[11,"<"],[6,"User"],[11,">({"]],["    ",[9,"headlineColumnId"],[11,":"]," ",[3,"'name'"],[11,","]],["    ",[5,"groupBy"],[11,":"]," ",[11,"("],[12,"row"],[11,")"]," ",[2,"=>"]," ",[12,"row"],[11,"."],[9,"status"],[11,","]],["    ",[5,"patchFor"],[11,":"]," ",[11,"("],[12,"key"],[11,")"]," ",[2,"=>"]," ",[11,"({"]," ",[9,"status"],[11,":"]," ",[12,"key"]," ",[11,"}),"]],["    ",[9,"columns"],[11,":"]," ",[11,"["]],["      ",[11,"{"]," ",[9,"key"],[11,":"]," ",[3,"'active'"],[11,","]," ",[9,"label"],[11,":"]," ",[3,"'Active'"]," ",[11,"},"]],["      ",[11,"{"]," ",[9,"key"],[11,":"]," ",[3,"'invited'"],[11,","]," ",[9,"label"],[11,":"]," ",[3,"'Invited'"]," ",[11,"},"]],["      ",[11,"{"]," ",[9,"key"],[11,":"]," ",[3,"'paused'"],[11,","]," ",[9,"label"],[11,":"]," ",[3,"'Paused'"]," ",[11,"},"]],["    ",[11,"],"]],["  ",[11,"}),"]],[[11,"]"]],[],[[11,"<"],[7,"DataGridLayoutSwitcher"]," ",[8,"layouts"],[10,"="],[11,"{"],[12,"layouts"],[11,"}"]," ",[11,"/>"]],[[11,"<"],[7,"DataGridView"]," ",[8,"columns"],[10,"="],[11,"{"],[12,"columns"],[11,"}"]," ",[8,"layouts"],[10,"="],[11,"{"],[12,"layouts"],[11,"}"]," ",[11,"/>"]]]`,"data-language":`tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`import {
  DataGridView,
  cardsLayout,
  kanbanLayout,
  mediaGridLayout,
  DataGridLayoutSwitcher,
} from '@kitora/datagrid'

const layouts = [
  cardsLayout<User>({
    headlineColumnId: 'name',
    bodyColumnIds: ['role', 'status', 'team'],
  }),
  kanbanLayout<User>({
    headlineColumnId: 'name',
    groupBy: (row) => row.status,
    patchFor: (key) => ({ status: key }),
    columns: [
      { key: 'active', label: 'Active' },
      { key: 'invited', label: 'Invited' },
      { key: 'paused', label: 'Paused' },
    ],
  }),
]

<DataGridLayoutSwitcher layouts={layouts} />
<DataGridView columns={columns} layouts={layouts} />
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`'table'`}),` is always present; passing `,(0,n.jsx)(r.code,{children:`layouts={[]}`}),` shows only the
table option.`]}),`
`,(0,n.jsx)(r.h2,{children:(0,n.jsx)(r.code,{children:`cardsLayout(options)`})}),`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[5,"cardsLayout"],[11,"<"],[6,"TRow"],[11,">({"]],["  headlineColumnId?",[11,":"]," ",[12,"string"],"      ",[1,"// default: first column"]],["  ",[12,"subheadColumnId"],[10,"?:"]," ",[12,"string"]],["  ",[12,"bodyColumnIds"],[10,"?:"]," ",[12,"string"],[11,"[]"]],["  ",[12,"minCardWidth"],[10,"?:"]," ",[12,"string"],"          ",[1,"// default '16rem'"]],["  ",[12,"footer"],[10,"?:"]," ",[11,"("],[12,"row"],[11,")"]," ",[2,"=>"]," ",[12,"ReactNode"]],["  ",[12,"enableRowReorder"],[10,"?:"]," ",[12,"boolean"],"     ",[1,"// default false — see /docs/datagrid/row-reorder"]],["  ",[12,"dragHandle"],[10,"?:"]," ",[3,"'whole-card'"]," ",[10,"|"]," ",[3,"'icon'"]," ",[10,"|"]," ",[3,"'none'"],"  ",[1,"// default 'whole-card'"]],[[11,"})"]]]`,"data-language":`ts`,children:(0,n.jsx)(r.code,{className:`language-ts`,children:`cardsLayout<TRow>({
  headlineColumnId?: string      // default: first column
  subheadColumnId?: string
  bodyColumnIds?: string[]
  minCardWidth?: string          // default '16rem'
  footer?: (row) => ReactNode
  enableRowReorder?: boolean     // default false — see /docs/datagrid/row-reorder
  dragHandle?: 'whole-card' | 'icon' | 'none'  // default 'whole-card'
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Same data flow as the table. Cards inherit row actions, context
menu, selection, group-by sections. When `,(0,n.jsx)(r.code,{children:`enableRowReorder`}),` is on,
the cards become drag sources via the pointer-driven `,(0,n.jsx)(r.em,{children:`free-flow`}),`
hook — the dragged card visually lifts and follows the cursor.
`,(0,n.jsx)(r.code,{children:`dragHandle`}),` picks where the drag gesture originates (`,(0,n.jsx)(r.a,{href:`/kits/datagrid/docs/row-reorder`,children:`full guide`}),`).`]}),`
`,(0,n.jsx)(r.h2,{children:(0,n.jsx)(r.code,{children:`kanbanLayout(options)`})}),`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[5,"kanbanLayout"],[11,"<"],[6,"TRow"],[11,">({"]],["  ",[5,"groupBy"],[11,":"]," ",[11,"("],[12,"row"],[11,")"]," ",[2,"=>"]," ",[12,"string"],"                 ",[1,"// key for the column the row belongs in"]],["  ",[12,"patchFor"],": ",[11,"("],[12,"key"],[11,")"]," ",[2,"=>"]," ",[12,"Partial"],[10,"<"],[12,"TRow"],[10,">"],"         ",[1,"// patch dispatched on drop"]],["  ",[12,"columns"],": ",[12,"KanbanColumnDef"],[11,"[]"],"               ",[1,"// ordered columns"]],["  ",[12,"headlineColumnId"],[10,"?:"]," ",[12,"string"]],["  ",[12,"subheadColumnId"],[10,"?:"]," ",[12,"string"]],[[11,"})"]]]`,"data-language":`ts`,children:(0,n.jsx)(r.code,{className:`language-ts`,children:`kanbanLayout<TRow>({
  groupBy: (row) => string                 // key for the column the row belongs in
  patchFor: (key) => Partial<TRow>         // patch dispatched on drop
  columns: KanbanColumnDef[]               // ordered columns
  headlineColumnId?: string
  subheadColumnId?: string
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Drag a card to another column → calls `,(0,n.jsx)(r.code,{children:`mutators.updateRow(rowId, patchFor(targetKey))`}),`. Auto-shows "Drop here" zones for empty
columns.`]}),`
`,(0,n.jsx)(r.h2,{children:`Opening a row from the keyboard`}),`
`,(0,n.jsxs)(r.p,{children:[`When `,(0,n.jsx)(r.code,{children:`onRowClick`}),` is set, every card (`,(0,n.jsx)(r.code,{children:`cardsLayout`}),`) and `,(0,n.jsx)(r.code,{children:`<DataGridVirtual>`}),` row is a Tab stop (a kanban board is one Tab stop whose arrows walk its cards), and pressing `,(0,n.jsx)(r.strong,{children:`o`}),` on the focused card or row opens it, the keyboard twin of clicking it. `,(0,n.jsx)(r.strong,{children:`Enter`}),` opens as well when the row has no drag; on a draggable row (`,(0,n.jsx)(r.code,{children:`enableRowReorder`}),`, or any kanban card) Enter and Space belong to the keyboard drag (they pick the row up and drop it), so `,(0,n.jsx)(r.code,{children:`o`}),` is the one key that works everywhere. Only a plain key counts: Shift, Alt, Ctrl and Meta chords are left to the browser and the host. Each row carries the keys in `,(0,n.jsx)(r.code,{children:`aria-keyshortcuts`}),` (`,(0,n.jsx)(r.code,{children:`o`}),`, or `,(0,n.jsx)(r.code,{children:`Enter o`}),` without drag) so screen readers announce them, and `,(0,n.jsx)(r.code,{children:`<DataGridShortcutsHelp>`}),` lists `,(0,n.jsx)(r.code,{children:`o`}),` with the other grid keys. The table layout keeps its own row semantics.`]}),`
`,(0,n.jsx)(r.h2,{children:`Presses inside a row`}),`
`,(0,n.jsxs)(r.p,{children:[`A press that starts on an interactive child of a row or card is the child's, never the row's `,(0,n.jsx)(r.code,{children:`onRowClick`}),`: a button, a link, a form control, a label, anything with an interactive role (a menu item, a switch, a checkbox), a cut text's "show all" button, and anything inside a popover, tooltip or menu opened from the row (drawn elsewhere, but React bubbles its events through the row). A click that ends a text selection inside the row does not open it either, so a person can copy a value. `,(0,n.jsx)(r.strong,{children:`Enter`}),` and `,(0,n.jsx)(r.strong,{children:`Space`}),` on a focused child act on the child only. Every pressable row and card in Kitora asks the same rule, `,(0,n.jsx)(r.code,{children:`isChildPress(event)`}),` from `,(0,n.jsx)(r.code,{children:`@kitora/primitives/dom`}),`: the table, `,(0,n.jsx)(r.code,{children:`<DataGridVirtual>`}),`, cards, kanban and media grid layouts, `,(0,n.jsx)(r.code,{children:`ItemList`}),` and `,(0,n.jsx)(r.code,{children:`TreeView`}),` rows, sidebar rows, the dnd kit's `,(0,n.jsx)(r.code,{children:`SortableTree`}),` and `,(0,n.jsx)(r.code,{children:`Kanban`}),`, and an interactive `,(0,n.jsx)(r.code,{children:`Card`}),`, `,(0,n.jsx)(r.code,{children:`Item`}),` or `,(0,n.jsx)(r.code,{children:`KanbanCard`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`For an app's own cell content the rule cannot recognise, mark the element:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`data-press-own`}),`: presses inside it are its own (a custom control drawn with plain elements);`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`data-press-through`}),`: a press on it opens the row although it looks interactive (an element that carries a role for another reason).`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[12,"columns"],[10,"="],[11,"{["]],[[9,"  "],[11,"{"],[9," id"],[11,":"],[9," "],[3,"'rating'"],[11,","],[9," header"],[11,":"],[9," "],[3,"'Rating'"],[11,","],[9," "],[5,"cell"],[11,":"],[9," "],[11,"("],[12,"r"],[11,")"],[9," "],[2,"=>"],[9," "],[11,"<"],[7,"StarRating"],[9," "],[8,"data-press-own"],[9," "],[8,"value"],[10,"="],[11,"{"],[12,"r"],[11,"."],[9,"rating"],[11,"}"],[9," "],[11,"/>"],[9," "],[11,"},"]],[[9,"  "],[11,"{"],[9," id"],[11,":"],[9," "],[3,"'status'"],[11,","],[9," header"],[11,":"],[9," "],[3,"'Status'"],[11,","],[9," "],[5,"cell"],[11,":"],[9," "],[11,"("],[12,"r"],[11,")"],[9," "],[2,"=>"],[9," "],[11,"<"],[7,"span"],[9," "],[8,"role"],[10,"="],[3,"\\"status\\""],[9," "],[8,"data-press-through"],[11,">{"],[12,"r"],[11,"."],[9,"status"],[11,"}</"],[7,"span"],[11,">"],[9," "],[11,"},"]],[[11,"]"],[9,"}"]]]`,"data-language":`tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`columns={[
  { id: 'rating', header: 'Rating', cell: (r) => <StarRating data-press-own value={r.rating} /> },
  { id: 'status', header: 'Status', cell: (r) => <span role="status" data-press-through>{r.status}</span> },
]}
`})}),`
`,(0,n.jsxs)(r.p,{children:[`A row of your own (a custom layout) uses the same rule: `,(0,n.jsx)(r.code,{children:`onClick={(e) => { if (!isChildPress(e)) open(row) }}`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{children:[`Custom layouts — `,(0,n.jsx)(r.code,{children:`DataGridLayout`}),` interface`]}),`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[2,"interface"]," ",[6,"DataGridLayout"],[11,"<"],[6,"TRow"],[11,">"]," ",[11,"{"]],["  ",[12,"id"],[10,":"]," ",[6,"string"]],["  ",[12,"label"],[10,":"]," ",[6,"string"]],["  ",[12,"icon"],[10,"?:"]," ",[6,"LucideIcon"]],["  ",[5,"render"],[10,":"]," ",[11,"("],[12,"ctx"],[10,":"]," ",[6,"LayoutCtx"],[11,"<"],[6,"TRow"],[11,">)"]," ",[2,"=>"]," ",[6,"ReactNode"]],[[11,"}"]]]`,"data-language":`ts`,children:(0,n.jsx)(r.code,{className:`language-ts`,children:`interface DataGridLayout<TRow> {
  id: string
  label: string
  icon?: LucideIcon
  render: (ctx: LayoutCtx<TRow>) => ReactNode
}
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`LayoutCtx`}),` exposes everything you need to draw rows:`]}),`
`,`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[2,"interface"]," ",[6,"LayoutCtx"],[11,"<"],[6,"TRow"],[11,">"]," ",[11,"{"]],["  ",[12,"rows"],[10,":"]," ",[6,"TRow"],[11,"[]"]],["  ",[12,"columns"],[10,":"]," ",[2,"readonly"]," ",[6,"DataGridColumn"],[11,"<"],[6,"TRow"],[11,">[]"]],["  ",[12,"loading"],[10,":"]," ",[6,"boolean"]],["  ",[12,"fetching"],[10,":"]," ",[6,"boolean"]],["  ",[12,"isFiltered"],[10,":"]," ",[6,"boolean"]],["  ",[5,"getRowId"],[10,":"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"string"]],["  ",[12,"density"],[10,":"]," ",[3,"'compact'"]," ",[10,"|"]," ",[3,"'comfortable'"]],["  ",[12,"emptyState"],[10,":"]," ",[6,"ReactNode"]],["  ",[12,"loadingState"],[10,":"]," ",[6,"ReactNode"]],[],["  ",[1,"/* selection */"]],["  ",[12,"selectedIds"],[10,":"]," ",[6,"string"],[11,"[]"]],["  ",[5,"isSelected"],[10,":"]," ",[11,"("],[12,"id"],[10,":"]," ",[6,"string"],[11,")"]," ",[2,"=>"]," ",[6,"boolean"]],["  ",[5,"toggleSelected"],[10,":"]," ",[11,"("],[12,"id"],[10,":"]," ",[6,"string"],[11,","]," ",[12,"value"],[10,"?:"]," ",[6,"boolean"],[11,")"]," ",[2,"=>"]," ",[6,"void"]],[],["  ",[1,"/* row interactions */"]],["  ",[5,"onRowClick"],[10,"?:"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"void"]],["  ",[5,"rowAccent"],[10,"?:"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"string"]," ",[10,"|"]," ",[6,"undefined"]],[],["  ",[1,"/* row actions */"]],["  ",[5,"leftActions"],[10,"?:"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"ActionItem"],[11,"[]"]],["  ",[5,"rightActions"],[10,"?:"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"ActionItem"],[11,"[]"]],["  ",[5,"rightMenuActions"],[10,"?:"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"ActionItem"],[11,"[]"]],["  ",[5,"contextMenuActions"],[10,"?:"]," ",[11,"("],[12,"row"],[10,":"]," ",[6,"TRow"],[11,")"]," ",[2,"=>"]," ",[6,"ActionItem"],[11,"[]"]],[[11,"}"]]]`,"data-language":`ts`,children:(0,n.jsx)(r.code,{className:`language-ts`,children:`interface LayoutCtx<TRow> {
  rows: TRow[]
  columns: readonly DataGridColumn<TRow>[]
  loading: boolean
  fetching: boolean
  isFiltered: boolean
  getRowId: (row: TRow) => string
  density: 'compact' | 'comfortable'
  emptyState: ReactNode
  loadingState: ReactNode

  /* selection */
  selectedIds: string[]
  isSelected: (id: string) => boolean
  toggleSelected: (id: string, value?: boolean) => void

  /* row interactions */
  onRowClick?: (row: TRow) => void
  rowAccent?: (row: TRow) => string | undefined

  /* row actions */
  leftActions?: (row: TRow) => ActionItem[]
  rightActions?: (row: TRow) => ActionItem[]
  rightMenuActions?: (row: TRow) => ActionItem[]
  contextMenuActions?: (row: TRow) => ActionItem[]
}
`})}),`
`,(0,n.jsx)(r.h3,{children:`Row menus`}),`
`,(0,n.jsxs)(r.p,{children:[`In the table, the row actions (`,(0,n.jsx)(r.code,{children:`rightActions`}),`, `,(0,n.jsx)(r.code,{children:`rightMenuActions`}),`, or the adapter's default Edit and Delete) are the last column, pinned to the inline end like an `,(0,n.jsx)(r.code,{children:`end`}),` column, so they stay on screen while a wide table scrolls sideways (a phone). A trailing pinned column sits just before them.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`RowActionsMenu`}),` (the "…") and the row's context menu draw the same `,(0,n.jsx)(r.code,{children:`ActionItem`}),` list. A label stays on one line: the menu grows to its longest label up to 24rem, never wider than the screen (`,(0,n.jsx)(r.code,{children:`min(24rem, 100vw - 1rem)`}),`; a general dropdown stops at 20rem, row actions often name the record), and a longer label is cut with an ellipsis, its whole text in Kitora's tooltip on hover and on the item's keyboard highlight; the label stays the item's whole accessible name. When some items have an icon, the ones without keep its space, so every label starts at the same inset. An item's `,(0,n.jsx)(r.code,{children:`description`}),` adds a second line, named in its `,(0,n.jsx)(r.code,{children:`aria-describedby`}),` (a disabled "Archive" can say why). Classes per part: `,(0,n.jsx)(r.code,{children:`rowMenuClassNames={{ content, item, icon, label, description }}`}),` on `,(0,n.jsx)(r.code,{children:`<DataGrid>`}),` and `,(0,n.jsx)(r.code,{children:`<DataGridVirtual>`}),` reaches every row's menus, `,(0,n.jsx)(r.code,{children:`<DataGridUIProvider rowMenuClassNames>`}),` does it for every row menu inside, kanban cards and your own `,(0,n.jsx)(r.code,{children:`RowActionsMenu`}),` included (the grid's own prop, or a menu's `,(0,n.jsx)(r.code,{children:`classNames`}),`, wins part by part: its `,(0,n.jsx)(r.code,{children:`content`}),` replaces the provider's and keeps its `,(0,n.jsx)(r.code,{children:`item`}),`), `,(0,n.jsx)(r.code,{children:`classNames`}),` does the same on `,(0,n.jsx)(r.code,{children:`RowActionsMenu`}),` and `,(0,n.jsx)(r.code,{children:`useRowContextMenu`}),`; a `,(0,n.jsx)(r.code,{children:`max-w-*`}),` on `,(0,n.jsx)(r.code,{children:`content`}),` changes the width limit.`]}),`
`,(0,n.jsx)(r.p,{children:`Minimal custom layout:`}),`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[2,"const"]," ",[12,"tableOfContents"],[10,":"]," ",[6,"DataGridLayout"],[11,"<"],[6,"Chapter"],[11,">"]," ",[10,"="]," ",[11,"{"]],["  ",[9,"id"],[11,":"]," ",[3,"'toc'"],[11,","]],["  ",[9,"label"],[11,":"]," ",[3,"'TOC'"],[11,","]],["  ",[5,"render"],[11,":"]," ",[11,"({"]," ",[12,"rows"],[11,","]," ",[12,"isSelected"],[11,","]," ",[12,"toggleSelected"]," ",[11,"})"]," ",[2,"=>"]," ",[11,"("]],["    ",[11,"<"],[7,"ol"]," ",[8,"className"],[10,"="],[3,"\\"space-y-1\\""],[11,">"]],["      ",[11,"{"],[12,"rows"],[11,"."],[5,"map"],[11,"(("],[12,"r"],[11,")"]," ",[2,"=>"]," ",[11,"("]],["        ",[11,"<"],[7,"li"]," ",[8,"key"],[10,"="],[11,"{"],[12,"r"],[11,"."],[9,"id"],[11,"}>"]],["          ",[11,"<"],[7,"button"]],["            ",[8,"data-row-id"],[10,"="],[11,"{"],[12,"r"],[11,"."],[9,"id"],[11,"}"]],["            ",[8,"data-selected"],[10,"="],[11,"{"],[5,"isSelected"],[11,"("],[12,"r"],[11,"."],[9,"id"],[11,")"]," ",[10,"||"]," ",[4,"undefined"],[11,"}"]],["            ",[8,"onClick"],[10,"="],[11,"{()"]," ",[2,"=>"]," ",[5,"toggleSelected"],[11,"("],[12,"r"],[11,"."],[9,"id"],[11,")}"]],["            ",[8,"className"],[10,"="],[3,"\\"block w-full text-left\\""]],["          ",[11,">"]],["            ",[11,"{"],[12,"r"],[11,"."],[9,"title"],[11,"}"]],["          ",[11,"</"],[7,"button"],[11,">"]],["        ",[11,"</"],[7,"li"],[11,">"]],["      ",[11,"))}"]],["    ",[11,"</"],[7,"ol"],[11,">"]],["  ",[11,"),"]],[[11,"}"]]]`,"data-language":`tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`const tableOfContents: DataGridLayout<Chapter> = {
  id: 'toc',
  label: 'TOC',
  render: ({ rows, isSelected, toggleSelected }) => (
    <ol className="space-y-1">
      {rows.map((r) => (
        <li key={r.id}>
          <button
            data-row-id={r.id}
            data-selected={isSelected(r.id) || undefined}
            onClick={() => toggleSelected(r.id)}
            className="block w-full text-left"
          >
            {r.title}
          </button>
        </li>
      ))}
    </ol>
  ),
}
`})}),`
`,(0,n.jsx)(r.p,{children:`Two conventions worth following:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Emit `,(0,n.jsx)(r.code,{children:`data-row-id={rowId}`}),` on each selectable element — lets
`,(0,n.jsx)(r.code,{children:`useDataGridRubberBand`}),` + `,(0,n.jsx)(r.code,{children:`useDataGridLongPress`}),` work without
extra config.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Use the provided `,(0,n.jsx)(r.code,{children:`emptyState`}),` / `,(0,n.jsx)(r.code,{children:`loadingState`}),` for parity with the
built-in layouts.`]}),`
`]}),`
`,`
`,`
`,(0,n.jsx)(r.h2,{children:`Persisting the active layout`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`layoutId`}),` lives in `,(0,n.jsx)(r.code,{children:`useDataGridUI()`}),`. `,(0,n.jsx)(r.code,{children:`useDataGridUrlSync`}),` persists
it to the query string out of the box, so a `,(0,n.jsx)(r.code,{children:`?layout=kanban`}),` URL
hydrates the right view on reload.`]}),`
`,`
`,(0,n.jsx)(r.pre,{"data-tokens":`[[[5,"useDataGridUrlSync"],[11,"({"]," ",[9,"namespace"],[11,":"]," ",[3,"'users'"]," ",[11,"})"]]]`,"data-language":`tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`useDataGridUrlSync({ namespace: 'users' })
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Saved views (`,(0,n.jsx)(r.code,{children:`<DataGridViewSelector>`}),`) snapshot the layout too — pick
"Kanban draft" and you're back where you left it.`]}),`
`]})}function a(e={}){let{wrapper:r}={...t(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}export{a as default,r as meta};