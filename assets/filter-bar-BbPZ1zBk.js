import{n as e,r as t}from"./rolldown-runtime-S-ySWqyJ.js";import{Gc as n,Oc as r,Vc as i,wi as a}from"./index-8cM3uV-9.js";import{t as o}from"./badge-BuGa8gD1.js";import{t as s}from"./defaults-CmIYclVs.js";import{t as c}from"./filter-bar-BDeSfCwt.js";var l=e({FilterBarAppDefaults:()=>m}),u=t(n(),1),d=i(),f={filterBar:{labels:{group:`Filtres`,add:`Filtrer`,clearAll:`Tout effacer`,remove:e=>`Retirer le filtre ${e.label}`,count:e=>e===0?`Aucun filtre`:e===1?`1 filtre appliqué`:`${e} filtres appliqués`}}},p=[{id:`status`,label:`Statut`,value:`Ouvert`},{id:`owner`,label:`Responsable`,value:`Alice`}];function m(){let[e,t]=(0,u.useState)(p);return(0,d.jsx)(s,{...f,children:(0,d.jsx)(c,{filters:e,onRemove:e=>t(t=>t.filter(t=>t.id!==e)),onClear:()=>t([])})})}var h=e({FilterBarChipsWithAddClear:()=>g});function g(){let[e,t]=(0,u.useState)([{id:`status`,label:`Status`,value:`open`},{id:`priority`,label:`Priority`,value:`p0,p1`}]);return(0,d.jsx)(`div`,{className:`flex flex-wrap items-center gap-3 justify-start`,children:(0,d.jsx)(c,{filters:e,onRemove:e=>t(t=>t.filter(t=>t.id!==e)),onClear:()=>t([]),available:[{id:`assignee`,label:`Assignee`},{id:`project`,label:`Project`},{id:`tag`,label:`Tag`}],onAdd:e=>t(t=>[...t,{id:e,label:e,value:`any`}])})})}var _=e({FilterBarComposeIssueList:()=>b}),v=[{id:`status`,label:`Status`},{id:`owner`,label:`Owner`},{id:`label`,label:`Label`}],y=[{id:`1`,title:`Fix login redirect`,status:`Open`},{id:`2`,title:`Dark mode chart colours`,status:`Open`},{id:`3`,title:`Upgrade the date picker`,status:`Closed`}];function b(){let[e,t]=(0,u.useState)([{id:`status`,label:`Status`,value:`Open`}]),n=e.find(e=>e.id===`status`)?.value,r=n?y.filter(e=>e.status===n):y;return(0,d.jsxs)(`div`,{className:`w-full max-w-md space-y-3`,children:[(0,d.jsx)(c,{filters:e,available:v,onRemove:e=>t(t=>t.filter(t=>t.id!==e)),onClear:()=>t([]),onAdd:e=>t(t=>t.some(t=>t.id===e)?t:[...t,{id:e,label:v.find(t=>t.id===e)?.label??e,value:`Open`}])}),(0,d.jsx)(`ul`,{className:`divide-y divide-border rounded-md border border-border bg-card text-sm`,children:r.map(e=>(0,d.jsxs)(`li`,{className:`flex items-center justify-between gap-2 px-3 py-2`,children:[e.title,(0,d.jsx)(o,{variant:`outline`,children:e.status})]},e.id))})]})}var x=e({FilterBarEditAndKeyboard:()=>C}),S={status:[`open`,`in review`,`closed`],priority:[`p0`,`p1`,`p2`],owner:[`me`,`anyone`]};function C(){let[e,t]=(0,u.useState)([{id:`status`,label:`Status`,value:`open`},{id:`priority`,label:`Priority`,value:`p0`},{id:`owner`,label:`Owner`,value:`me`}]);return(0,d.jsxs)(`div`,{className:`w-full max-w-lg space-y-2`,children:[(0,d.jsx)(c,{filters:e,onEdit:e=>t(t=>t.map(t=>{if(t.id!==e)return t;let n=S[e]??[t.value];return{...t,value:n[(n.indexOf(t.value)+1)%n.length]??t.value}})),onRemove:e=>t(t=>t.filter(t=>t.id!==e)),onClear:()=>t([])}),(0,d.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Click a chip to change its value. Tab to a chip and press Delete or Backspace to remove it.`})]})}var w=e({FilterBarRenderChipAndLabels:()=>T});function T(){let[e,t]=(0,u.useState)([{id:`statut`,label:`Statut`,value:`ouvert`},{id:`etiquette`,label:`Étiquette`,value:`bug`}]);return(0,d.jsx)(c,{filters:e,onRemove:e=>t(t=>t.filter(t=>t.id!==e)),onClear:()=>t([]),labels:{group:`Filtres`,clearAll:`Tout effacer`,remove:e=>`Retirer le filtre ${e.label}`,count:e=>e===0?`Aucun filtre`:`${e} filtre(s) actif(s)`},renderChip:(e,{remove:t,removeLabel:n})=>(0,d.jsxs)(o,{variant:`secondary`,className:`gap-1 pe-0.5`,children:[e.label,` : `,e.value,(0,d.jsx)(`button`,{type:`button`,onClick:t,"aria-label":n,className:`grid size-4 place-items-center rounded-full hover:bg-muted`,children:(0,d.jsx)(a,{className:`size-3`})})]})})}var E=`import { useState } from "react"
import { FilterBar, type FilterChip } from "@kitora/ui/filter-bar"
import { UIDefaultsProvider, type UIDefaults } from "@kitora/ui/defaults"

// Set once at the app's root: every filter bar below speaks French, the task list's included.
const FRENCH: UIDefaults = {
  filterBar: {
    labels: {
      group: "Filtres",
      add: "Filtrer",
      clearAll: "Tout effacer",
      remove: (chip) => \`Retirer le filtre \${chip.label}\`,
      count: (count) => (count === 0 ? "Aucun filtre" : count === 1 ? "1 filtre appliqué" : \`\${count} filtres appliqués\`),
    },
  },
}

const START: FilterChip[] = [
  { id: "status", label: "Statut", value: "Ouvert" },
  { id: "owner", label: "Responsable", value: "Alice" },
]

export function FilterBarAppDefaults() {
  const [filters, setFilters] = useState(START)
  return (
    <UIDefaultsProvider {...FRENCH}>
      <FilterBar filters={filters} onRemove={(id) => setFilters((f) => f.filter((c) => c.id !== id))} onClear={() => setFilters([])} />
    </UIDefaultsProvider>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(E,()=>r(()=>import(`./app-defaults-D0n5mrRO.js`),[]));var D=`import { useState } from "react"
import { FilterBar } from "@kitora/ui/filter-bar"

export function FilterBarChipsWithAddClear() {
  const [filters, setFilters] = useState([
    { id: "status", label: "Status", value: "open" },
    { id: "priority", label: "Priority", value: "p0,p1" },
  ])
  return (
    <div className="flex flex-wrap items-center gap-3 justify-start">
      <FilterBar
        filters={filters}
        onRemove={(id) => setFilters((prev) => prev.filter((f) => f.id !== id))}
        onClear={() => setFilters([])}
        available={[
          { id: "assignee", label: "Assignee" },
          { id: "project", label: "Project" },
          { id: "tag", label: "Tag" },
        ]}
        onAdd={(id) => setFilters((prev) => [...prev, { id, label: id, value: "any" }])}
      />
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(D,()=>r(()=>import(`./chips-with-add-clear-Cn0PnyKx.js`),[]));var O=`import { useState } from "react"
import { Badge } from "@kitora/ui/badge"
import { FilterBar } from "@kitora/ui/filter-bar"
import type { FilterChip } from "@kitora/ui/filter-bar"

const available = [
  { id: "status", label: "Status" },
  { id: "owner", label: "Owner" },
  { id: "label", label: "Label" },
]

const issues = [
  { id: "1", title: "Fix login redirect", status: "Open" },
  { id: "2", title: "Dark mode chart colours", status: "Open" },
  { id: "3", title: "Upgrade the date picker", status: "Closed" },
]

export function FilterBarComposeIssueList() {
  const [filters, setFilters] = useState<FilterChip[]>([{ id: "status", label: "Status", value: "Open" }])
  const status = filters.find((f) => f.id === "status")?.value
  const rows = status ? issues.filter((i) => i.status === status) : issues
  return (
    <div className="w-full max-w-md space-y-3">
      <FilterBar
        filters={filters}
        available={available}
        onRemove={(id) => setFilters((prev) => prev.filter((f) => f.id !== id))}
        onClear={() => setFilters([])}
        onAdd={(id) =>
          setFilters((prev) =>
            prev.some((f) => f.id === id) ? prev : [...prev, { id, label: available.find((a) => a.id === id)?.label ?? id, value: "Open" }],
          )
        }
      />
      <ul className="divide-y divide-border rounded-md border border-border bg-card text-sm">
        {rows.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-2 px-3 py-2">
            {i.title}
            <Badge variant="outline">{i.status}</Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(O,()=>r(()=>import(`./compose-D8mrDSQ6.js`),[]));var k=`import { useState } from "react"
import { FilterBar } from "@kitora/ui/filter-bar"
import type { FilterChip } from "@kitora/ui/filter-bar"

const next: Record<string, string[]> = {
  status: ["open", "in review", "closed"],
  priority: ["p0", "p1", "p2"],
  owner: ["me", "anyone"],
}

export function FilterBarEditAndKeyboard() {
  const [filters, setFilters] = useState<FilterChip[]>([
    { id: "status", label: "Status", value: "open" },
    { id: "priority", label: "Priority", value: "p0" },
    { id: "owner", label: "Owner", value: "me" },
  ])
  const edit = (id: string) =>
    setFilters((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f
        const values = next[id] ?? [f.value]
        return { ...f, value: values[(values.indexOf(f.value) + 1) % values.length] ?? f.value }
      }),
    )
  return (
    <div className="w-full max-w-lg space-y-2">
      <FilterBar filters={filters} onEdit={edit} onRemove={(id) => setFilters((prev) => prev.filter((f) => f.id !== id))} onClear={() => setFilters([])} />
      <p className="text-xs text-muted-foreground">Click a chip to change its value. Tab to a chip and press Delete or Backspace to remove it.</p>
    </div>
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(k,()=>r(()=>import(`./edit-and-keyboard-BomXK_aE.js`),[]));var A=`import { useState } from "react"
import { X } from "lucide-react"
import { FilterBar } from "@kitora/ui/filter-bar"
import type { FilterChip } from "@kitora/ui/filter-bar"
import { Badge } from "@kitora/ui/badge"

export function FilterBarRenderChipAndLabels() {
  const [filters, setFilters] = useState<FilterChip[]>([
    { id: "statut", label: "Statut", value: "ouvert" },
    { id: "etiquette", label: "Étiquette", value: "bug" },
  ])
  return (
    <FilterBar
      filters={filters}
      onRemove={(id) => setFilters((prev) => prev.filter((f) => f.id !== id))}
      onClear={() => setFilters([])}
      labels={{ group: "Filtres", clearAll: "Tout effacer", remove: (chip) => \`Retirer le filtre \${chip.label}\`, count: (n) => (n === 0 ? "Aucun filtre" : \`\${n} filtre(s) actif(s)\`) }}
      renderChip={(chip, { remove, removeLabel }) => (
        <Badge variant="secondary" className="gap-1 pe-0.5">
          {chip.label} : {chip.value}
          <button type="button" onClick={remove} aria-label={removeLabel} className="grid size-4 place-items-center rounded-full hover:bg-muted">
            <X className="size-3" />
          </button>
        </Badge>
      )}
    />
  )
}
`;(globalThis.__kitoraSnippetTokens??=new Map).set(A,()=>r(()=>import(`./render-chip-and-labels-CKq0MZvY.js`),[]));var j={"./demos/filter-bar/app-defaults.tsx":l,"./demos/filter-bar/chips-with-add-clear.tsx":h,"./demos/filter-bar/compose.tsx":_,"./demos/filter-bar/edit-and-keyboard.tsx":x,"./demos/filter-bar/render-chip-and-labels.tsx":w},M={"./demos/filter-bar/app-defaults.tsx":E,"./demos/filter-bar/chips-with-add-clear.tsx":D,"./demos/filter-bar/compose.tsx":O,"./demos/filter-bar/edit-and-keyboard.tsx":k,"./demos/filter-bar/render-chip-and-labels.tsx":A};export{j as modules,M as sources};