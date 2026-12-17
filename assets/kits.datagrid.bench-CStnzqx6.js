import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{n as t}from"./truncate-BjcktzW_.js";import{Ct as n,Q as r,Y as i,xt as a}from"./data-grid-highlight-DAP6wM_g.js";import{s as o}from"./kit-docs-BxfkL8FS.js";import{Qc as s,lr as c,nl as l,zc as u}from"./index-YT43GRdg.js";import{n as d}from"./data-grid-Bm3BPrzk.js";import{t as f}from"./data-grid-virtual-D-s0ZLNP.js";import"./kit-gallery-CdCi00Sn.js";import{t as p}from"./example-DPrX31pq.js";var m=e(l(),1),h=s(),g=Array.from({length:1e3},(e,t)=>({id:String(t+1),sku:`W-${String(t+1).padStart(4,`0`)}`,name:`Acme widget ${t+1}`,note:`Widget ${t+1} ships from the acme north warehouse in a padded box with a spare bolt, a printed guide and a long note`}));function _(e){return i()([{id:`sku`,header:`SKU`,size:100,cell:e=>e.sku},{id:`name`,header:`Name`,size:180,cell:e=>e.name},{id:`note`,header:`Note`,size:260,cell:n=>e===`grid`?(0,h.jsx)(t,{className:`block`,children:n.note}):(0,h.jsx)(c,{truncatedText:{measure:e},children:(0,h.jsx)(t,{className:`block`,children:n.note})}),meta:{className:`max-w-[16rem]`}}])}function v(){let e=typeof window>`u`?new URLSearchParams:new URLSearchParams(window.location.search),t=e.get(`grid`)===`virtual`,i=e.get(`measure`)===`observe`?`observe`:`grid`,o=(0,m.useMemo)(()=>_(i),[i]),s=(0,m.useMemo)(()=>r({initial:g}),[]),[c,l]=(0,m.useState)(!1),u=(0,m.useRef)(0),p=(0,m.useRef)(null),v=()=>window.__observers??{ro:0,mo:0},y=(0,m.useRef)({ro:0,mo:0});return(0,m.useLayoutEffect)(()=>{if(!c)return;let e=0,n=()=>{let r=document.querySelectorAll(`[data-testid="bench-grid"] tbody tr, [data-testid="bench-grid"] [data-row-id]`).length;if(r<(t?5:g.length)){e=requestAnimationFrame(n);return}e=requestAnimationFrame(()=>{let e=performance.now()-u.current,t=v();p.current?.setAttribute(`data-mount-ms`,e.toFixed(1)),p.current?.setAttribute(`data-ro`,String(t.ro-y.current.ro)),p.current?.setAttribute(`data-mo`,String(t.mo-y.current.mo)),p.current?.setAttribute(`data-rows`,String(r)),p.current&&(p.current.textContent=`${e.toFixed(1)} ms · ${t.ro-y.current.ro} resize and ${t.mo-y.current.mo} mutation observers · ${r} rows in the DOM`)})};return e=requestAnimationFrame(n),()=>cancelAnimationFrame(e)},[c,t]),(0,h.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,h.jsxs)(`div`,{className:`flex items-center gap-3 text-sm`,children:[(0,h.jsxs)(`button`,{type:`button`,"data-action":`mount`,className:`rounded-md border px-3 py-1`,onClick:()=>{y.current={...v()},u.current=performance.now(),l(!0)},children:[`Mount `,t?`DataGridVirtual`:`DataGrid`,` with 1,000 rows (`,i===`observe`?`every text observed`:`measured on rest`,`)`]}),(0,h.jsx)(`div`,{ref:p,"data-testid":`bench-result`,className:`text-muted-foreground`})]}),c?(0,h.jsx)(`div`,{"data-testid":`bench-grid`,children:(0,h.jsx)(n,{defaultPageSize:1/0,children:(0,h.jsx)(a,{adapter:s,children:t?(0,h.jsx)(f,{columns:o,selectable:!1,height:480,rowHeight:36}):(0,h.jsx)(d,{columns:o,selectable:!1})})})}):null]})}var y=`import { useLayoutEffect, useMemo, useRef, useState } from "react"
import { DataGrid, DataGridProvider, DataGridUIProvider, DataGridVirtual, createInMemoryAdapter, defineColumns } from "@kitora/datagrid"
import { UIDefaultsProvider } from "@kitora/ui/defaults"
import { TruncatedText, type TruncationMeasure } from "@kitora/ui/truncate"

interface Widget {
  id: string
  sku: string
  name: string
  note: string
}

/** 1,000 obviously fake widgets, each with a note too long for its column. */
const widgets: Widget[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i + 1),
  sku: \`W-\${String(i + 1).padStart(4, "0")}\`,
  name: \`Acme widget \${i + 1}\`,
  note: \`Widget \${i + 1} ships from the acme north warehouse in a padded box with a spare bolt, a printed guide and a long note\`,
}))

/** The note column, its text cut by \`TruncatedText\`; \`observe\` forces every cell to measure itself (the old way). */
function columnsFor(measure: TruncationMeasure | "grid") {
  const note = (r: Widget) =>
    measure === "grid" ? (
      <TruncatedText className="block">{r.note}</TruncatedText>
    ) : (
      <UIDefaultsProvider truncatedText={{ measure }}>
        <TruncatedText className="block">{r.note}</TruncatedText>
      </UIDefaultsProvider>
    )
  return defineColumns<Widget>()([
    { id: "sku", header: "SKU", size: 100, cell: (r) => r.sku },
    { id: "name", header: "Name", size: 180, cell: (r) => r.name },
    { id: "note", header: "Note", size: 260, cell: note, meta: { className: "max-w-[16rem]" } },
  ])
}

/**
 * A 1,000-row grid with a cut text in every row, for \`task datagrid:bench\`: "Mount" times mount start to rows painted
 * (\`data-mount-ms\`), and the page counts the resize and mutation observers the grid creates (\`data-ro\`, \`data-mo\`; the
 * bench script wraps both constructors). \`?grid=virtual\` uses DataGridVirtual; \`?measure=observe\` makes every cut
 * text measure itself, as before rows measured on rest.
 */
export function TruncateBench() {
  const params = typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.search)
  const virtual = params.get("grid") === "virtual"
  const measure = params.get("measure") === "observe" ? "observe" : "grid"
  const columns = useMemo(() => columnsFor(measure), [measure])
  const adapter = useMemo(() => createInMemoryAdapter({ initial: widgets }), [])
  const [shown, setShown] = useState(false)
  const start = useRef(0)
  const out = useRef<HTMLDivElement>(null)
  const counts = () => (window as unknown as { __observers?: { ro: number; mo: number } }).__observers ?? { ro: 0, mo: 0 }
  const before = useRef({ ro: 0, mo: 0 })

  useLayoutEffect(() => {
    if (!shown) return undefined
    // Rows painted: the rows are in the document, then the frame after them is drawn.
    let frame = 0
    const wait = () => {
      const rows = document.querySelectorAll('[data-testid="bench-grid"] tbody tr, [data-testid="bench-grid"] [data-row-id]').length
      if (rows < (virtual ? 5 : widgets.length)) {
        frame = requestAnimationFrame(wait)
        return
      }
      frame = requestAnimationFrame(() => {
        const ms = performance.now() - start.current
        const now = counts()
        out.current?.setAttribute("data-mount-ms", ms.toFixed(1))
        out.current?.setAttribute("data-ro", String(now.ro - before.current.ro))
        out.current?.setAttribute("data-mo", String(now.mo - before.current.mo))
        out.current?.setAttribute("data-rows", String(rows))
        if (out.current) out.current.textContent = \`\${ms.toFixed(1)} ms · \${now.ro - before.current.ro} resize and \${now.mo - before.current.mo} mutation observers · \${rows} rows in the DOM\`
      })
    }
    frame = requestAnimationFrame(wait)
    return () => cancelAnimationFrame(frame)
  }, [shown, virtual])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3 text-sm">
        <button
          type="button"
          data-action="mount"
          className="rounded-md border px-3 py-1"
          onClick={() => {
            before.current = { ...counts() }
            start.current = performance.now()
            setShown(true)
          }}
        >
          Mount {virtual ? "DataGridVirtual" : "DataGrid"} with 1,000 rows ({measure === "observe" ? "every text observed" : "measured on rest"})
        </button>
        <div ref={out} data-testid="bench-result" className="text-muted-foreground" />
      </div>
      {shown ? (
        <div data-testid="bench-grid">
          <DataGridUIProvider defaultPageSize={Infinity}>
            <DataGridProvider adapter={adapter}>
              {virtual ? (
                <DataGridVirtual<Widget> columns={columns} selectable={false} height={480} rowHeight={36} />
              ) : (
                <DataGrid<Widget> columns={columns} selectable={false} />
              )}
            </DataGridProvider>
          </DataGridUIProvider>
        </div>
      ) : null}
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(y,()=>u(()=>import(`./truncate-bench-D00F-UgY.js`),[]));function b(){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(o,{title:`1,000 rows with cut texts`,children:`A grid of 1,000 rows whose note column is cut: its rows measure a cut text only when the pointer rests on it or a cell gets keyboard focus, so they add no observer per row. Add ?grid=virtual for DataGridVirtual, ?measure=observe to make every text measure itself.`}),(0,h.jsx)(p,{n:1,title:`Mount 1,000 rows`,blurb:`Mount times the grid from mount start to rows painted and counts the resize and mutation observers it creates.`,code:y,children:(0,h.jsx)(v,{})})]})}export{b as component};